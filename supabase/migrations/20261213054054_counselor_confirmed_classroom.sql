begin;

alter table public.codes add column includes_qabilet boolean not null default false
  check (not includes_qabilet or (module='core' and school_id is not null and counselor_id is not null));

create table bagyt_private.classroom_links (
  token_hash bytea primary key,
  counselor_id uuid not null references public.profiles(id),
  school_id uuid not null references public.schools(id),
  class_name text not null check (char_length(class_name) between 1 and 40),
  expires_at timestamptz not null
);
create table bagyt_private.classroom_requests (
  student_id uuid primary key references public.profiles(id),
  counselor_id uuid not null references public.profiles(id),
  school_id uuid references public.schools(id),
  class_name text,
  created_at timestamptz not null default clock_timestamp()
);
create table bagyt_private.test_code_requests (
  id uuid primary key default gen_random_uuid(),
  counselor_id uuid not null references public.profiles(id),
  school_id uuid not null references public.schools(id),
  quantity integer not null check (quantity between 1 and 100),
  created_at timestamptz not null default clock_timestamp(),
  fulfilled_at timestamptz
);
alter table bagyt_private.classroom_links enable row level security;
alter table bagyt_private.classroom_requests enable row level security;
alter table bagyt_private.test_code_requests enable row level security;
revoke all on bagyt_private.classroom_links,bagyt_private.classroom_requests,bagyt_private.test_code_requests
  from public,anon,authenticated;
create index classroom_requests_by_counselor on bagyt_private.classroom_requests(counselor_id,created_at);
create unique index one_open_test_code_request on bagyt_private.test_code_requests(counselor_id,school_id)
  where fulfilled_at is null;

create function bagyt_private.create_classroom_link(p_school uuid,p_class text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  token text := replace(gen_random_uuid()::text,'-','');
begin
  if not exists (select 1 from public.school_counselors s join public.profiles p on p.id=s.counselor_id
    where s.counselor_id=actor and s.school_id=p_school and p.role='counselor')
  then raise exception 'School assignment required' using errcode='42501'; end if;
  insert into bagyt_private.classroom_links values (
    sha256(convert_to(token,'UTF8')),actor,p_school,btrim(p_class),now()+interval '30 days');
  return token;
end $$;

create function bagyt_private.request_classroom(p_link text,p_email text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  counselor uuid;
  destination uuid;
  class_label text;
begin
  if not exists (select 1 from public.profiles p join auth.users u on u.id=p.id
    where p.id=actor and p.role='student' and u.email_confirmed_at is not null)
  then return false; end if;
  if exists(select 1 from public.memberships where student_id=actor) then return false; end if;
  if p_link is not null then
    if p_link !~ '^[a-f0-9]{32}$' then return false; end if;
    select l.counselor_id,l.school_id,l.class_name into counselor,destination,class_label
    from bagyt_private.classroom_links l
    join public.school_counselors s on s.counselor_id=l.counselor_id and s.school_id=l.school_id
    join public.profiles p on p.id=s.counselor_id and p.role='counselor'
    where l.token_hash=sha256(convert_to(p_link,'UTF8')) and l.expires_at>now();
  elsif length(btrim(p_email)) between 3 and 254 then
    select p.id into counselor from auth.users u join public.profiles p on p.id=u.id and p.role='counselor'
    where lower(u.email)=lower(btrim(p_email)) and exists (
      select 1 from public.school_counselors s where s.counselor_id=p.id);
  end if;
  if counselor is null then return false; end if;
  insert into bagyt_private.classroom_requests(student_id,counselor_id,school_id,class_name)
  values (actor,counselor,destination,class_label)
  on conflict (student_id) do update set counselor_id=excluded.counselor_id,school_id=excluded.school_id,
    class_name=excluded.class_name,created_at=clock_timestamp();
  return true;
end $$;

create function bagyt_private.confirm_classroom(p_student uuid,p_school uuid,p_class text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  request bagyt_private.classroom_requests%rowtype;
  actual_school uuid;
  actual_class text;
begin
  if not exists(select 1 from public.profiles where id=actor and role='counselor') then return false; end if;
  select * into request from bagyt_private.classroom_requests
    where student_id=p_student and counselor_id=actor and created_at>now()-interval '30 days'
    for update;
  if not found then return false; end if;
  actual_school := coalesce(request.school_id,p_school);
  actual_class := coalesce(request.class_name,btrim(p_class));
  if coalesce(length(actual_class),0) not between 1 and 40 or not exists(
    select 1 from public.school_counselors where counselor_id=actor and school_id=actual_school)
  then return false; end if;
  insert into public.memberships (student_id,counselor_id,school_id,class_name)
    values (p_student,actor,actual_school,actual_class)
    on conflict (student_id) do nothing;
  if not exists (select 1 from public.memberships
    where student_id=p_student and counselor_id=actor and school_id=actual_school) then return false; end if;
  delete from bagyt_private.classroom_requests where student_id=p_student and counselor_id=actor;
  return true;
end $$;

create function bagyt_private.access_panel()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  actor_role text;
begin
  select role into actor_role from public.profiles where id=actor;
  if actor_role='counselor' then
    return jsonb_build_object(
      'pending',coalesce((select jsonb_agg(to_jsonb(r) order by r.created_at)
        from (select q.student_id,p.display_name as student,q.school_id,q.class_name,q.created_at
          from bagyt_private.classroom_requests q join public.profiles p on p.id=q.student_id
          where q.counselor_id=actor and q.created_at>now()-interval '30 days'
            and not exists(select 1 from public.memberships m where m.student_id=q.student_id)
          order by q.created_at limit 100) r),'[]'::jsonb),
      'codes',coalesce((select jsonb_agg(to_jsonb(c))
        from (select c.id,c.school_id,s.name as school,c.expires_at,p.id as student_id,p.display_name as student,
          case when c.revoked_at is not null then 'revoked' when c.expires_at<=now() then 'expired'
            when c.redeemed_by is not null then 'used' else 'available' end as state
          from public.codes c join public.schools s on s.id=c.school_id
          left join public.profiles p on p.id=c.redeemed_by and exists (
            select 1 from public.memberships m where m.student_id=p.id and m.counselor_id=actor)
          where c.counselor_id=actor and c.includes_qabilet order by c.issued_at desc,c.id limit 200) c),'[]'::jsonb),
      'requests',coalesce((select jsonb_agg(to_jsonb(r))
        from (select q.id,s.name as school,q.quantity,q.fulfilled_at from bagyt_private.test_code_requests q
          join public.schools s on s.id=q.school_id where counselor_id=actor
          order by q.created_at desc limit 25) r),'[]'::jsonb));
  elsif actor_role='student' then
    return jsonb_build_object(
      'linked', (select p.display_name from public.memberships m join public.profiles p on p.id=m.counselor_id
        where m.student_id=actor),
      'requested', (select p.display_name from bagyt_private.classroom_requests q join public.profiles p
        on p.id=q.counselor_id where q.student_id=actor and q.created_at>now()-interval '30 days'));
  elsif actor_role='admin' then
    return jsonb_build_object('requests',coalesce((select jsonb_agg(to_jsonb(r))
      from (select q.id,s.name as school,p.display_name as counselor,q.quantity
        from bagyt_private.test_code_requests q join public.schools s on s.id=q.school_id
        join public.profiles p on p.id=q.counselor_id
        where q.fulfilled_at is null order by q.created_at limit 100) r),'[]'::jsonb));
  end if;
  raise exception 'Staff role required' using errcode='42501';
end $$;

create function bagyt_private.request_test_codes(p_school uuid,p_count integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare actor uuid := (select auth.uid());
begin
  if not exists(select 1 from public.school_counselors s join public.profiles p on p.id=s.counselor_id
    where s.school_id=p_school and s.counselor_id=actor and p.role='counselor') then return false; end if;
  insert into bagyt_private.test_code_requests(counselor_id,school_id,quantity)
    values (actor,p_school,p_count)
    on conflict (counselor_id,school_id) where fulfilled_at is null
    do update set quantity=excluded.quantity;
  return true;
end $$;

create function bagyt_private.fulfill_test_codes(p_request uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  request bagyt_private.test_code_requests%rowtype;
  issued integer;
  token_hashes bytea[];
begin
  if not exists(select 1 from public.profiles where id=actor and role='admin')
  then raise exception 'Administrator role required' using errcode='42501'; end if;
  select * into request from bagyt_private.test_code_requests where id=p_request and fulfilled_at is null for update;
  if not found then return 0; end if;
  select array_agg(sha256(convert_to(code,'UTF8'))) into token_hashes
    from public.bagyt_platform_issue(request.counselor_id,request.school_id,'core',request.quantity);
  update public.codes c set includes_qabilet=true where c.token_hash=any(token_hashes);
  get diagnostics issued = row_count;
  if issued <> request.quantity then raise exception 'Incomplete code batch'; end if;
  update bagyt_private.test_code_requests set fulfilled_at=clock_timestamp() where id=request.id;
  return issued;
end $$;

create function bagyt_private.grant_classroom_tests(p_student uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  destination uuid;
  code_id uuid;
begin
  if not exists(select 1 from public.profiles where id=actor and role='counselor')
    then raise exception 'Counselor role required' using errcode='42501'; end if;
  select m.school_id into destination from public.memberships m
    join public.school_counselors s on s.counselor_id=m.counselor_id and s.school_id=m.school_id
    where m.student_id=p_student and m.counselor_id=actor for update of m;
  if not found then return 'unconfirmed'; end if;
  if exists(select 1 from public.codes c where c.redeemed_by=p_student and c.counselor_id=actor
    and c.school_id=destination and c.includes_qabilet and c.revoked_at is null and c.expires_at>clock_timestamp())
    then return 'already'; end if;
  select c.id into code_id from public.codes c
    where c.counselor_id=actor and c.school_id=destination and c.includes_qabilet
      and c.redeemed_by is null and c.revoked_at is null and c.expires_at>clock_timestamp()
    order by c.expires_at,c.id limit 1 for update skip locked;
  if not found then return 'empty'; end if;
  update public.codes set redeemed_by=p_student,redeemed_at=clock_timestamp() where id=code_id;
  return 'granted';
end $$;

create function public.bagyt_platform_create_classroom_link(p_school uuid,p_class text)
returns text language sql security invoker set search_path = ''
as $$ select bagyt_private.create_classroom_link(p_school,p_class); $$;
revoke execute on function bagyt_private.create_classroom_link(uuid,text),public.bagyt_platform_create_classroom_link(uuid,text)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.create_classroom_link(uuid,text),public.bagyt_platform_create_classroom_link(uuid,text)
  to authenticated;

create function public.bagyt_platform_request_classroom(p_link text,p_email text)
returns boolean language sql security invoker set search_path = ''
as $$ select bagyt_private.request_classroom(p_link,p_email); $$;
revoke execute on function bagyt_private.request_classroom(text,text),public.bagyt_platform_request_classroom(text,text)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.request_classroom(text,text),public.bagyt_platform_request_classroom(text,text)
  to authenticated;

create function public.bagyt_platform_confirm_classroom(p_student uuid,p_school uuid,p_class text)
returns boolean language sql security invoker set search_path = ''
as $$ select bagyt_private.confirm_classroom(p_student,p_school,p_class); $$;
revoke execute on function bagyt_private.confirm_classroom(uuid,uuid,text),public.bagyt_platform_confirm_classroom(uuid,uuid,text)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.confirm_classroom(uuid,uuid,text),public.bagyt_platform_confirm_classroom(uuid,uuid,text)
  to authenticated;

create function public.bagyt_platform_access_panel()
returns jsonb language sql security invoker set search_path = ''
as $$ select bagyt_private.access_panel(); $$;
revoke execute on function bagyt_private.access_panel(),public.bagyt_platform_access_panel()
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.access_panel(),public.bagyt_platform_access_panel()
  to authenticated;

create function public.bagyt_platform_request_test_codes(p_school uuid,p_count integer)
returns boolean language sql security invoker set search_path = ''
as $$ select bagyt_private.request_test_codes(p_school,p_count); $$;
revoke execute on function bagyt_private.request_test_codes(uuid,integer),public.bagyt_platform_request_test_codes(uuid,integer)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.request_test_codes(uuid,integer),public.bagyt_platform_request_test_codes(uuid,integer)
  to authenticated;

create function public.bagyt_platform_fulfill_test_codes(p_request uuid)
returns integer language sql security invoker set search_path = ''
as $$ select bagyt_private.fulfill_test_codes(p_request); $$;
revoke execute on function bagyt_private.fulfill_test_codes(uuid),public.bagyt_platform_fulfill_test_codes(uuid)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.fulfill_test_codes(uuid),public.bagyt_platform_fulfill_test_codes(uuid)
  to authenticated;

create function public.bagyt_platform_grant_classroom_tests(p_student uuid)
returns text language sql security invoker set search_path = ''
as $$ select bagyt_private.grant_classroom_tests(p_student); $$;
revoke execute on function bagyt_private.grant_classroom_tests(uuid),public.bagyt_platform_grant_classroom_tests(uuid)
  from public,anon,authenticated,service_role;
grant execute on function bagyt_private.grant_classroom_tests(uuid),public.bagyt_platform_grant_classroom_tests(uuid)
  to authenticated;
create or replace function bagyt_private.qabilet_attempt(p_action text, p_item integer, p_choice integer)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  permitted_code uuid;
  run public.attempts%rowtype;
  item integer;
  at_time timestamptz;
  saved_report jsonb;
begin
  if not exists (select 1 from public.profiles where id = actor and role in ('student','adult')) then
    raise exception 'Learner account required' using errcode = '42501';
  end if;
  if p_action is null or p_action not in ('state','next','answer')
    or (p_action = 'next' and (p_item is null or p_item not between 1 and 210))
    or (p_action = 'answer' and (p_item is null or p_item not between 1 and 210
      or p_choice is null or p_choice not between 0 and 5)) then
    raise exception 'Invalid QABILET request' using errcode = '22023';
  end if;

  select * into run from public.attempts
    where user_id = actor and version = 'qabilet-pilot-v1'
    for update;
  if run.completed_at is not null then
    select report into strict saved_report from public.results where attempt_id = run.id;
    return jsonb_build_object('status','completed','report',saved_report);
  end if;

  select c.id into permitted_code from public.codes c
  where c.redeemed_by = actor and (c.module = 'qabilet' or c.includes_qabilet)
    and c.revoked_at is null and c.expires_at > clock_timestamp()
    and ((c.school_id is null and c.counselor_id is null) or exists (
      select 1 from public.memberships m where m.student_id = actor
        and m.counselor_id = c.counselor_id and m.school_id = c.school_id))
  order by (c.id = run.code_id) desc nulls last, c.expires_at desc, c.id
  limit 1 for share of c;
  if permitted_code is null then return jsonb_build_object('status','unavailable'); end if;

  if run.id is null then
    if p_action <> 'next' or p_item <> 1 then
      return jsonb_build_object('status','ready','item',1);
    end if;
    insert into public.attempts (user_id, code_id, version)
      values (actor, permitted_code, 'qabilet-pilot-v1')
      on conflict (user_id) where version = 'qabilet-pilot-v1' do nothing;
    select * into strict run from public.attempts
      where user_id = actor and version = 'qabilet-pilot-v1' for update;
    -- Another session may have completed the attempt while this request waited.
    if run.completed_at is not null then
      select report into strict saved_report from public.results where attempt_id = run.id;
      return jsonb_build_object('status','completed','report',saved_report);
    end if;
  end if;

  select coalesce(max(item_no),0) + 1 into item from public.answers where attempt_id = run.id;
  at_time := clock_timestamp();
  if p_action <> 'state' and permitted_code <> run.code_id then
    update public.attempts set code_id = permitted_code where id = run.id;
  end if;
  if p_action = 'next' and p_item = item and run.qabilet_deadline is null then
    run.qabilet_deadline := at_time + interval '30 seconds';
    update public.attempts set qabilet_deadline = run.qabilet_deadline where id = run.id;
  elsif p_action = 'answer' and p_item = item and run.qabilet_deadline is not null
    and (p_choice > 0 or at_time >= run.qabilet_deadline) then
    insert into public.answers (attempt_id,item_no,choice)
      values (run.id,item,case when at_time >= run.qabilet_deadline then 0 else p_choice end);
    if item = 210 then
      saved_report := bagyt_private.qabilet_pilot_score(run.id);
      insert into public.results (attempt_id, report, algorithm_version)
        values (run.id, saved_report, 'qabilet-pilot-v1');
      update public.attempts set qabilet_deadline = null, completed_at = at_time where id = run.id;
      return jsonb_build_object('status','completed','report',saved_report);
    end if;
    item := item + 1;
    run.qabilet_deadline := null;
    update public.attempts set qabilet_deadline = null where id = run.id;
  end if;

  if run.qabilet_deadline is not null then
    return jsonb_build_object('status','question','item',item,
      'remaining_ms',greatest(0,floor(extract(epoch from (run.qabilet_deadline - clock_timestamp())) * 1000)::integer));
  end if;
  return jsonb_build_object('status',case when item > 1 and (item - 1) % 25 = 0
    then 'break' else 'ready' end,'item',item);
end;
$$;

commit;
