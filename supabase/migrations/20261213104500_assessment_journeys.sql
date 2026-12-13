begin;

create table bagyt_private.assessment_intake (
  user_id uuid primary key references public.profiles(id),
  age smallint not null check (age between 13 and 120),
  grade smallint check (grade between 8 and 11),
  goal text not null check (goal in ('explore','compare','prepare','change')),
  updated_at timestamptz not null default clock_timestamp()
);
create table bagyt_private.assessment_drafts (
  user_id uuid not null references public.profiles(id),
  module text not null,
  submission_id uuid not null,
  answers smallint[] not null,
  revision integer not null check (revision > 0),
  primary key (user_id,module)
);
alter table bagyt_private.assessment_intake enable row level security;
alter table bagyt_private.assessment_drafts enable row level security;
revoke all on bagyt_private.assessment_intake,bagyt_private.assessment_drafts from public,anon,authenticated;

create function bagyt_private.intake(p_age smallint,p_grade smallint,p_goal text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  actor_role text;
begin
  select role into actor_role from public.profiles where id=actor;
  if actor_role is null or actor_role not in ('student','adult') then
    raise exception 'Learner account required' using errcode='42501';
  end if;
  if p_age is not null then
    if (actor_role='student') is distinct from (p_grade is not null) then
      raise exception 'Grade must match account type' using errcode='22023';
    end if;
    insert into bagyt_private.assessment_intake(user_id,age,grade,goal) values(actor,p_age,p_grade,p_goal)
    on conflict (user_id) do update set age=excluded.age,grade=excluded.grade,goal=excluded.goal,updated_at=clock_timestamp();
  end if;
  return (select jsonb_build_object('age',i.age,'grade',i.grade,'goal',i.goal)
    from bagyt_private.assessment_intake i where i.user_id=actor);
end $$;

create function bagyt_private.assessment_draft(p_module text,p_answers smallint[],p_submission uuid,p_revision integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  expected integer := case p_module when 'interests' then 12 when 'workstyle' then 8 when 'klimov' then 10
    when 'gardner' then 16 when 'holland' then 12 when 'ennea' then 18 end;
  saved bagyt_private.assessment_drafts%rowtype;
  wrote boolean := false;
begin
  if not exists(select 1 from public.profiles where id=actor and role in ('student','adult')) then
    raise exception 'Learner account required' using errcode='42501';
  end if;
  if expected is null then raise exception 'Unknown assessment' using errcode='22023'; end if;
  if p_module <> 'interests' and not exists (
    select 1 from public.codes c join public.memberships m on m.student_id=actor
      and m.counselor_id=c.counselor_id and m.school_id=c.school_id
    where c.redeemed_by=actor and c.module='core' and c.revoked_at is null and c.expires_at>clock_timestamp()
  ) then raise exception 'Active core access required' using errcode='42501'; end if;
  if p_answers is not null then
    if p_submission is null or p_revision is null or p_revision < 0 or cardinality(p_answers)>expected
      or (cardinality(p_answers)>0 and (array_ndims(p_answers) is distinct from 1 or array_lower(p_answers,1)<>1))
      or exists(select 1 from unnest(p_answers) a(value)
        where a.value is null or a.value not between 0 and case when p_module='interests' then 2 else 4 end)
    then raise exception 'Invalid draft responses' using errcode='22023'; end if;
    if p_revision=0 then
      insert into bagyt_private.assessment_drafts(user_id,module,submission_id,answers,revision)
      values(actor,p_module,p_submission,p_answers,1) on conflict (user_id,module) do nothing;
    else
      update bagyt_private.assessment_drafts
      set answers=p_answers,submission_id=p_submission,revision=revision+1
      where user_id=actor and module=p_module and revision=p_revision;
    end if;
    wrote := found;
  end if;
  select * into saved from bagyt_private.assessment_drafts where user_id=actor and module=p_module;
  return jsonb_build_object('answers',coalesce(to_jsonb(saved.answers),'[]'::jsonb),'revision',coalesce(saved.revision,0),
    'submission',saved.submission_id,'saved',wrote or (p_submission=saved.submission_id and p_answers=saved.answers),
    'completed',exists(select 1 from bagyt_private.assessment_runs r where r.user_id=actor and r.submission_id=saved.submission_id));
end $$;

create function bagyt_private.counselor_portfolio(p_student uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  student_name text;
begin
  select p.display_name into student_name from public.memberships m
    join public.profiles p on p.id=m.student_id and p.role='student'
    join public.profiles c on c.id=m.counselor_id and c.role='counselor'
    join public.school_counselors sc on sc.counselor_id=m.counselor_id and sc.school_id=m.school_id
    where m.student_id=p_student and m.counselor_id=actor;
  if not found then return null; end if;
  return jsonb_build_object('student',student_name,
    'runs',(select coalesce(jsonb_agg(to_jsonb(x) order by x.completed_at),'[]'::jsonb) from (
      select distinct on (r.module) r.module,r.version,r.answers,r.completed_at
      from bagyt_private.assessment_runs r where r.user_id=p_student
      order by r.module,r.completed_at desc,r.submission_id desc) x),
    'qabilet',(select r.report from public.attempts a join public.results r on r.attempt_id=a.id
      where a.user_id=p_student and a.version='qabilet-pilot-v1' and a.completed_at is not null));
end $$;

create function public.bagyt_platform_intake(p_age smallint default null,p_grade smallint default null,p_goal text default null)
returns jsonb language sql security invoker set search_path = '' as $$
select bagyt_private.intake(p_age,p_grade,p_goal); $$;
create function public.bagyt_platform_assessment_draft(p_module text,p_answers smallint[] default null,
  p_submission uuid default null,p_revision integer default null)
returns jsonb language sql security invoker set search_path = '' as $$
select bagyt_private.assessment_draft(p_module,p_answers,p_submission,p_revision); $$;
create function public.bagyt_platform_counselor_portfolio(p_student uuid)
returns jsonb language sql stable security invoker set search_path = '' as $$
select bagyt_private.counselor_portfolio(p_student); $$;
revoke execute on function public.bagyt_platform_intake(smallint,smallint,text),
  bagyt_private.intake(smallint,smallint,text),
  public.bagyt_platform_assessment_draft(text,smallint[],uuid,integer),bagyt_private.assessment_draft(text,smallint[],uuid,integer),
  public.bagyt_platform_counselor_portfolio(uuid),bagyt_private.counselor_portfolio(uuid) from public,anon,authenticated,service_role;
grant execute on function public.bagyt_platform_intake(smallint,smallint,text),
  bagyt_private.intake(smallint,smallint,text),
  public.bagyt_platform_assessment_draft(text,smallint[],uuid,integer),bagyt_private.assessment_draft(text,smallint[],uuid,integer),
  public.bagyt_platform_counselor_portfolio(uuid),bagyt_private.counselor_portfolio(uuid) to authenticated;

commit;
