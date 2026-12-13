begin;

create table bagyt_private.counselor_handles (
  counselor_id uuid primary key references public.profiles(id),
  handle text not null unique check (handle ~ '^[a-z0-9_]{3,24}$')
);
create table bagyt_private.classroom_messages (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id),
  counselor_id uuid not null references public.profiles(id),
  client_id uuid not null,
  author_id uuid not null references public.profiles(id),
  body text not null check (char_length(body) between 1 and 2000),
  sent_at timestamptz not null default clock_timestamp(),
  unique(author_id,client_id)
);
create index classroom_messages_thread on bagyt_private.classroom_messages(student_id,counselor_id,id desc);
create table bagyt_private.counselor_notes (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id),
  counselor_id uuid not null references public.profiles(id),
  client_id uuid not null,
  kind text not null check (kind in ('note','plan','done')),
  body text not null check (char_length(body) between 1 and 2000),
  saved_at timestamptz not null default clock_timestamp(),
  unique(counselor_id,client_id)
);
create index counselor_notes_by_student on bagyt_private.counselor_notes(counselor_id,student_id,id desc);
alter table bagyt_private.counselor_handles enable row level security;
alter table bagyt_private.classroom_messages enable row level security;
alter table bagyt_private.counselor_notes enable row level security;
revoke all on bagyt_private.counselor_handles,bagyt_private.classroom_messages,bagyt_private.counselor_notes
  from public,anon,authenticated;

create function bagyt_private.counselor_handle(p_handle text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
begin
  if not exists(select 1 from public.profiles p where p.id=actor and p.role='counselor')
    then raise exception 'Counselor role required' using errcode='42501'; end if;
  if p_handle is not null then
    insert into bagyt_private.counselor_handles(counselor_id,handle) values(actor,lower(btrim(p_handle,' @')))
    on conflict(counselor_id) do update set handle=excluded.handle;
  end if;
  return (select h.handle from bagyt_private.counselor_handles h where h.counselor_id=actor);
end $$;
create or replace function bagyt_private.request_classroom(p_link text,p_email text)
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
  elsif lower(btrim(p_email)) ~ '^@[a-z0-9_]{3,24}$' then
    select h.counselor_id into counselor from bagyt_private.counselor_handles h
    join public.profiles p on p.id=h.counselor_id and p.role='counselor'
    where h.handle=substr(lower(btrim(p_email)),2)
      and exists(select 1 from public.school_counselors sc where sc.counselor_id=h.counselor_id);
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

create or replace function bagyt_private.counselor_roster(p_offset integer)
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
        select p.id,p.display_name as student,m.class_name,s.name as school,a.completed_at,
          (select count(distinct r.module) from bagyt_private.assessment_runs r
            where r.user_id=p.id and r.module in ('interests','workstyle','klimov','gardner','ennea')) as assessments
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

create function bagyt_private.counselor_thread(p_student uuid,p_kind text,p_body text,p_client uuid,p_before bigint)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  student uuid;
  counselor uuid;
  is_counselor boolean;
begin
  select m.student_id,m.counselor_id,m.counselor_id=actor into student,counselor,is_counselor
  from public.memberships m
  join public.school_counselors sc on sc.counselor_id=m.counselor_id and sc.school_id=m.school_id
  join public.profiles c on c.id=m.counselor_id and c.role='counselor'
  join public.profiles s on s.id=m.student_id and s.role='student'
  where (p_student is null and m.student_id=actor) or (m.student_id=p_student and m.counselor_id=actor);
  if not found then return null; end if;
  if p_kind='chat' then
    if p_body is not null then
      insert into bagyt_private.classroom_messages(student_id,counselor_id,client_id,author_id,body)
      values(student,counselor,p_client,actor,btrim(p_body))
      on conflict(author_id,client_id) do nothing;
    end if;
    return (select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]'::jsonb) from (
      select m.id,m.body,m.sent_at as created,m.author_id=actor as mine
      from bagyt_private.classroom_messages m where m.student_id=student and m.counselor_id=counselor
        and (p_before is null or m.id<p_before) order by m.id desc limit 40) x);
  elsif p_kind='diary' and is_counselor then
    if p_body is not null then raise exception 'Use a diary entry kind' using errcode='22023'; end if;
  elsif p_kind in ('note','plan','done') and is_counselor then
    insert into bagyt_private.counselor_notes(student_id,counselor_id,client_id,kind,body)
    values(student,counselor,p_client,p_kind,btrim(p_body)) on conflict(counselor_id,client_id) do nothing;
  else
    return null;
  end if;
  return (select coalesce(jsonb_agg(to_jsonb(x) order by x.id),'[]'::jsonb) from (
    select n.id,n.kind,n.body,n.saved_at as created
    from bagyt_private.counselor_notes n where n.student_id=student and n.counselor_id=counselor
      and (p_before is null or n.id<p_before) order by n.id desc limit 40) x);
end $$;

create function public.bagyt_platform_counselor_handle(p_handle text default null)
returns text language sql security invoker set search_path = '' as $$
  select bagyt_private.counselor_handle(p_handle);
$$;
create function public.bagyt_platform_counselor_thread(p_student uuid default null,p_kind text default 'chat',
  p_body text default null,p_client uuid default null,p_before bigint default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select bagyt_private.counselor_thread(p_student,p_kind,p_body,p_client,p_before);
$$;
revoke execute on function public.bagyt_platform_counselor_handle(text),bagyt_private.counselor_handle(text),
  public.bagyt_platform_counselor_thread(uuid,text,text,uuid,bigint),bagyt_private.counselor_thread(uuid,text,text,uuid,bigint)
  from public,anon,authenticated,service_role;
grant execute on function public.bagyt_platform_counselor_handle(text),bagyt_private.counselor_handle(text),
  public.bagyt_platform_counselor_thread(uuid,text,text,uuid,bigint),bagyt_private.counselor_thread(uuid,text,text,uuid,bigint)
  to authenticated;


alter table bagyt_private.test_code_requests add column consultation boolean not null default false;
drop index bagyt_private.one_open_test_code_request;
create unique index one_open_test_code_request on bagyt_private.test_code_requests(counselor_id,school_id,consultation)
where fulfilled_at is null;

create table bagyt_private.consultation_token_key (
  only_row boolean primary key default true check (only_row),
  secret text not null
);
insert into bagyt_private.consultation_token_key(secret) values(gen_random_uuid()::text || gen_random_uuid()::text);
create table bagyt_private.consultation_allocations (
  code_id uuid primary key references public.codes(id),
  counselor_id uuid not null references public.profiles(id),
  school_id uuid not null references public.schools(id)
);
create index consultation_allocations_by_counselor on bagyt_private.consultation_allocations(counselor_id,code_id);
alter table bagyt_private.consultation_allocations enable row level security;
alter table bagyt_private.consultation_token_key enable row level security;
revoke all on bagyt_private.consultation_allocations,bagyt_private.consultation_token_key from public,anon,authenticated;

create function bagyt_private.consultation_token(p_code uuid)
returns text language sql stable security definer set search_path = '' as $$
  select 'BA-' || upper(left(encode(sha256(convert_to(k.secret || ':' || p_code::text,'UTF8')),'hex'),32))
  from bagyt_private.consultation_token_key k;
$$;
revoke execute on function bagyt_private.consultation_token(uuid) from public,anon,authenticated,service_role;

create or replace function bagyt_private.request_test_codes(p_school uuid,p_count integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare actor uuid := (select auth.uid());
begin
  if not exists(select 1 from public.school_counselors s join public.profiles p on p.id=s.counselor_id
    where s.school_id=p_school and s.counselor_id=actor and p.role='counselor') then return false; end if;
  insert into bagyt_private.test_code_requests(counselor_id,school_id,quantity,consultation)
    values (actor,p_school,p_count,false)
    on conflict (counselor_id,school_id,consultation) where fulfilled_at is null
    do update set quantity=excluded.quantity;
  return true;
end $$;

create function bagyt_private.consultation_codes(p_school uuid,p_count integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare actor uuid := (select auth.uid());
begin
  if not exists(select 1 from public.profiles p where p.id=actor and p.role='counselor')
  then raise exception 'Counselor role required' using errcode='42501'; end if;
  if p_school is not null then
    if not exists(select 1 from public.school_counselors sc where sc.school_id=p_school and sc.counselor_id=actor)
    then raise exception 'School assignment required' using errcode='42501'; end if;
    insert into bagyt_private.test_code_requests(counselor_id,school_id,quantity,consultation)
      values(actor,p_school,p_count,true)
      on conflict (counselor_id,school_id,consultation) where fulfilled_at is null
      do update set quantity=excluded.quantity;
  end if;
  return (select coalesce(jsonb_agg(to_jsonb(x) order by x.issued_at desc),'[]'::jsonb) from (
    select s.name as school,c.issued_at,c.expires_at,c.redeemed_at,
      case when c.redeemed_by is null and c.revoked_at is null and c.expires_at>now()
        then bagyt_private.consultation_token(c.id) end as code,
      case when c.revoked_at is not null then 'revoked' when c.redeemed_at is not null then 'used'
        when c.expires_at<=now() then 'expired' else 'available' end as state
    from bagyt_private.consultation_allocations a
    join public.codes c on c.id=a.code_id join public.schools s on s.id=a.school_id
    join public.school_counselors sc on sc.counselor_id=a.counselor_id and sc.school_id=a.school_id
    where a.counselor_id=actor order by c.issued_at desc,c.id limit 100) x);
end $$;

create function public.bagyt_platform_consultation_codes(p_school uuid default null,p_count integer default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select bagyt_private.consultation_codes(p_school,p_count);
$$;
revoke execute on function public.bagyt_platform_consultation_codes(uuid,integer),bagyt_private.consultation_codes(uuid,integer)
  from public,anon,authenticated,service_role;
grant execute on function public.bagyt_platform_consultation_codes(uuid,integer),bagyt_private.consultation_codes(uuid,integer)
  to authenticated;
create or replace function bagyt_private.access_panel()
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
        from (select q.id,s.name as school,q.quantity,q.consultation,q.fulfilled_at from bagyt_private.test_code_requests q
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
      from (select q.id,s.name as school,p.display_name as counselor,q.quantity,q.consultation
        from bagyt_private.test_code_requests q join public.schools s on s.id=q.school_id
        join public.profiles p on p.id=q.counselor_id
        where q.fulfilled_at is null order by q.created_at limit 100) r),'[]'::jsonb));
  end if;
  raise exception 'Staff role required' using errcode='42501';
end $$;

create or replace function bagyt_private.fulfill_test_codes(p_request uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  request bagyt_private.test_code_requests%rowtype;
  issued integer;
  token_hashes bytea[];
  code_id uuid;
  code text;
  next_year integer := extract(year from (now() at time zone 'Asia/Almaty') + interval '7 months');
  expiry timestamptz;
begin
  if not exists(select 1 from public.profiles where id=actor and role='admin')
  then raise exception 'Administrator role required' using errcode='42501'; end if;
  select * into request from bagyt_private.test_code_requests where id=p_request and fulfilled_at is null for update;
  if not found then return 0; end if;
  if request.consultation then
    if not exists(select 1 from public.school_counselors sc
      where sc.school_id=request.school_id and sc.counselor_id=request.counselor_id)
    then raise exception 'School assignment required' using errcode='42501'; end if;
    expiry := make_date(next_year,6,1)::timestamp at time zone 'Asia/Almaty';
    for index in 1..request.quantity loop
      code_id := gen_random_uuid();
      code := bagyt_private.consultation_token(code_id);
      insert into public.codes(id,token_hash,issued_by,module,expires_at)
      values(code_id,sha256(convert_to(code,'UTF8')),actor,'qabilet',expiry);
      insert into bagyt_private.consultation_allocations(code_id,counselor_id,school_id)
      values(code_id,request.counselor_id,request.school_id);
    end loop;
    update bagyt_private.test_code_requests set fulfilled_at=clock_timestamp() where id=request.id;
    return request.quantity;
  end if;
  select array_agg(sha256(convert_to(batch.code,'UTF8'))) into token_hashes
    from public.bagyt_platform_issue(request.counselor_id,request.school_id,'core',request.quantity) batch;
  update public.codes c set includes_qabilet=true where c.token_hash=any(token_hashes);
  get diagnostics issued = row_count;
  if issued <> request.quantity then raise exception 'Incomplete code batch'; end if;
  update bagyt_private.test_code_requests set fulfilled_at=clock_timestamp() where id=request.id;
  return issued;
end $$;

commit;
