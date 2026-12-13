begin;

create table bagyt_private.learner_invites (
  token_hash bytea primary key,
  counselor_id uuid not null references public.profiles(id),
  school_id uuid not null references public.schools(id),
  target_email text not null,
  class_name text not null,
  expires_at timestamptz not null default (now() + interval '7 days'),
  redeemed_by uuid references public.profiles(id)
);
alter table bagyt_private.learner_invites enable row level security;
revoke all on bagyt_private.learner_invites from public, anon, authenticated;

create function bagyt_private.learner_onboarding(p_name text, p_role text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  name text := btrim(p_name);
  confirmed_email text;
begin
  if p_role is null or p_role not in ('student','adult') or coalesce(length(name),0) not between 2 and 100 then
    raise exception 'Invalid learner details' using errcode = '22023';
  end if;
  select lower(a.email) into confirmed_email from auth.users a where a.id = actor and a.email_confirmed_at is not null;
  if confirmed_email is null
    or exists (select 1 from bagyt_private.initial_admin a where a.email = confirmed_email)
    or exists (select 1 from bagyt_private.staff s where s.id = actor) then
    return false;
  end if;
  insert into public.profiles (id,role,display_name) values (actor,p_role,name)
    on conflict (id) do nothing;
  return exists (select 1 from public.profiles p where p.id = actor and p.role in ('student','adult'));
end;
$$;

create function bagyt_private.counselor_roster(p_offset integer)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
begin
  if not exists (select 1 from public.profiles p where p.id = actor and p.role = 'counselor') then
    raise exception 'Counselor account required' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'schools', coalesce((
      select jsonb_agg(jsonb_build_object('id',s.id,'name',s.name) order by s.name,s.id)
      from public.school_counselors sc join public.schools s on s.id = sc.school_id
      where sc.counselor_id = actor
    ),'[]'::jsonb),
    'students', coalesce((
      select jsonb_agg(to_jsonb(learner) order by learner.student,learner.id)
      from (
        select p.id,p.display_name as student,m.class_name,s.name as school,a.completed_at
        from public.memberships m
        join public.profiles p on p.id = m.student_id and p.role = 'student'
        left join public.schools s on s.id = m.school_id
        left join public.attempts a on a.user_id = p.id and a.version = 'qabilet-pilot-v1'
        where m.counselor_id = actor
        order by p.display_name,p.id limit 26 offset greatest(0,coalesce(p_offset,0))
      ) learner
    ),'[]'::jsonb)
  );
end;
$$;

create function bagyt_private.issue_learner_invite(p_school uuid,p_email text,p_class text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  class_name text := btrim(p_class);
  email text := lower(btrim(p_email));
  token text := 'JOIN-' || upper(replace(gen_random_uuid()::text,'-',''));
begin
  if not exists (select 1 from public.school_counselors sc join public.profiles p on p.id = sc.counselor_id
    where sc.counselor_id = actor and sc.school_id = p_school and p.role = 'counselor') then
    raise exception 'School assignment required' using errcode = '42501';
  end if;
  if email is null or length(email) > 254 or email !~ '^[^[:space:]@]+@[^[:space:]@]+$'
    or coalesce(length(class_name),0) not between 1 and 40 then
    raise exception 'Invalid invitation details' using errcode = '22023';
  end if;
  insert into bagyt_private.learner_invites (token_hash,counselor_id,school_id,target_email,class_name)
    values (sha256(convert_to(token,'UTF8')),actor,p_school,email,class_name);
  return token;
end;
$$;

create function bagyt_private.learner_invite(p_code text,p_accept boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  confirmed_email text;
  normalized text := upper(btrim(p_code));
  invitation bagyt_private.learner_invites%rowtype;
  counselor_name text;
  school_name text;
begin
  if normalized is null or normalized !~ '^JOIN-[0-9A-F]{32}$' then return null; end if;
  select lower(a.email) into confirmed_email from auth.users a
    join public.profiles p on p.id = a.id and p.role = 'student'
    where a.id = actor and a.email_confirmed_at is not null;
  if confirmed_email is null then return null; end if;
  select i.* into invitation from bagyt_private.learner_invites i
    where i.token_hash = sha256(convert_to(normalized,'UTF8')) and i.target_email = confirmed_email
      and i.expires_at > now() and (i.redeemed_by is null or i.redeemed_by = actor)
    for update;
  if not found then return null; end if;
  select p.display_name,s.name into counselor_name,school_name
    from public.school_counselors sc join public.profiles p on p.id = sc.counselor_id and p.role = 'counselor'
    join public.schools s on s.id = sc.school_id
    where sc.counselor_id = invitation.counselor_id and sc.school_id = invitation.school_id
    for share of sc;
  if not found then return null; end if;
  if p_accept is true then
    insert into public.memberships (student_id,counselor_id,school_id,class_name)
      values (actor,invitation.counselor_id,invitation.school_id,invitation.class_name)
      on conflict (student_id) do nothing;
    if not exists (
      select 1 from public.memberships m where m.student_id = actor
        and m.counselor_id = invitation.counselor_id
        and m.school_id = invitation.school_id and m.class_name = invitation.class_name
      for share
    ) then return null; end if;
    update bagyt_private.learner_invites set redeemed_by = actor where token_hash = invitation.token_hash;
  end if;
  return jsonb_build_object('counselor',counselor_name,'school',school_name,
    'class_name',invitation.class_name,'accepted',p_accept is true);
end;
$$;

create function public.bagyt_platform_learner_onboarding(p_name text,p_role text)
returns boolean language sql security invoker set search_path = ''
as $$ select bagyt_private.learner_onboarding(p_name,p_role); $$;

create function public.bagyt_platform_counselor_roster(p_offset integer default 0)
returns jsonb language sql stable security invoker set search_path = ''
as $$ select bagyt_private.counselor_roster(p_offset); $$;

create function public.bagyt_platform_issue_learner_invite(p_school uuid,p_email text,p_class text)
returns text language sql security invoker set search_path = ''
as $$ select bagyt_private.issue_learner_invite(p_school,p_email,p_class); $$;

create function public.bagyt_platform_learner_invite(p_code text,p_accept boolean default false)
returns jsonb language sql security invoker set search_path = ''
as $$ select bagyt_private.learner_invite(p_code,p_accept); $$;

revoke execute on function bagyt_private.learner_onboarding(text,text),bagyt_private.counselor_roster(integer),
  bagyt_private.issue_learner_invite(uuid,text,text),bagyt_private.learner_invite(text,boolean),
  public.bagyt_platform_learner_onboarding(text,text),public.bagyt_platform_counselor_roster(integer),
  public.bagyt_platform_issue_learner_invite(uuid,text,text),public.bagyt_platform_learner_invite(text,boolean)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.learner_onboarding(text,text),bagyt_private.counselor_roster(integer),
  bagyt_private.issue_learner_invite(uuid,text,text),bagyt_private.learner_invite(text,boolean),
  public.bagyt_platform_learner_onboarding(text,text),public.bagyt_platform_counselor_roster(integer),
  public.bagyt_platform_issue_learner_invite(uuid,text,text),public.bagyt_platform_learner_invite(text,boolean)
  to authenticated;

commit;
