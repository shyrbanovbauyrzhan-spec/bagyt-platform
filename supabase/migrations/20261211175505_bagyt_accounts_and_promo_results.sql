create schema bagyt_private;
revoke all on schema bagyt_private from public;
grant usage on schema bagyt_private to anon, authenticated;

create table bagyt_private.staff (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 100),
  role text not null check (role in ('admin', 'counselor'))
);

create table bagyt_private.initial_admin (
  email text primary key check (email = lower(trim(email))),
  name text not null check (char_length(trim(name)) between 1 and 100)
);

create table bagyt_private.promos (
  code_hash bytea primary key,
  counselor_id uuid not null references bagyt_private.staff(id) on delete cascade,
  issued_by uuid references bagyt_private.staff(id) on delete set null,
  issued_at timestamptz not null default now(),
  submission_id uuid,
  completed_at timestamptz,
  result jsonb,
  check ((submission_id is null and completed_at is null and result is null)
    or (submission_id is not null and completed_at is not null and result is not null))
);

create index promos_counselor_completed on bagyt_private.promos (counselor_id, completed_at)
  where completed_at is not null;
alter table bagyt_private.staff enable row level security;
alter table bagyt_private.promos enable row level security;
alter table bagyt_private.initial_admin enable row level security;
revoke all on all tables in schema bagyt_private from public, anon, authenticated;

create function bagyt_private.profile() returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  profile jsonb;
begin
  if actor is null then return null; end if;
  with activated as (
    delete from bagyt_private.initial_admin pending
    using auth.users account
    where account.id = actor and account.email_confirmed_at is not null
      and lower(account.email) = pending.email
    returning pending.name
  )
  insert into bagyt_private.staff (id, name, role)
  select actor, name, 'admin' from activated
  on conflict (id) do update set name = excluded.name, role = excluded.role;

  select jsonb_build_object('name', name, 'role', role) into profile
  from bagyt_private.staff where id = actor;
  return profile;
end;
$$;

create function bagyt_private.counselors() returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name) order by name), '[]'::jsonb)
  from bagyt_private.staff where role = 'counselor'
  and exists (select 1 from bagyt_private.staff where id = (select auth.uid()) and role = 'admin');
$$;

create function bagyt_private.add_counselor(counselor_email text, display_name text) returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from bagyt_private.staff where id = (select auth.uid()) and role = 'admin') then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;
  if coalesce(char_length(trim(display_name)), 0) not between 1 and 100 then
    return false;
  end if;
  insert into bagyt_private.staff (id, name, role)
  select id, trim(display_name), 'counselor'
  from auth.users
  where lower(email) = lower(trim(counselor_email)) and email_confirmed_at is not null
  on conflict (id) do nothing;
  return found;
end;
$$;

create function bagyt_private.issue_promo(counselor uuid) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  code text := 'MK-' || upper(replace(gen_random_uuid()::text, '-', ''));
begin
  if not exists (select 1 from bagyt_private.staff where id = actor and role = 'admin') then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;
  insert into bagyt_private.promos (code_hash, counselor_id, issued_by)
  select sha256(convert_to(code, 'UTF8')), id, actor
  from bagyt_private.staff where id = counselor and role = 'counselor';
  if not found then
    raise exception 'Counselor not found' using errcode = '22023';
  end if;
  return code;
end;
$$;

create function bagyt_private.promo_status(code text, receipt uuid) returns text
language sql stable security definer set search_path = ''
as $$
  select coalesce((
    select case when submission_id is null then 'open'
                when submission_id = receipt then 'completed'
                else 'invalid' end
    from bagyt_private.promos
    where code ~ '^MK-[0-9A-F]{32}$' and code_hash = sha256(convert_to(code, 'UTF8'))
  ), 'invalid');
$$;

create function bagyt_private.submit_result(code text, receipt uuid, payload jsonb) returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  if receipt is null or code is null or code !~ '^MK-[0-9A-F]{32}$'
     or jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text) > 12000
     or coalesce(char_length(trim(payload->>'name')), 0) not between 1 and 100
     or coalesce(payload->>'mbti', '') !~ '^[EI][SN][TF][JP]$'
     or coalesce(payload->>'gardner', '') = '' or coalesce(payload->>'klimov', '') = ''
     or coalesce(payload->>'enneagram', '') !~ '^Тип [1-9]$'
     or jsonb_typeof(payload->'answers') is distinct from 'object' then
    return false;
  end if;
  update bagyt_private.promos
  set submission_id = receipt, completed_at = now(),
      result = jsonb_build_object(
        'name', trim(payload->>'name'), 'mbti', payload->>'mbti',
        'gardner', left(payload->>'gardner', 250), 'klimov', left(payload->>'klimov', 250),
        'enneagram', payload->>'enneagram', 'interests', left(payload->>'interests', 250),
        'answers', payload->'answers'
      )
  where code_hash = sha256(convert_to(code, 'UTF8')) and submission_id is null;
  return found or bagyt_private.promo_status(code, receipt) = 'completed';
end;
$$;

create function bagyt_private.counselor_results() returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(result || jsonb_build_object('completedOn', completed_at) order by completed_at), '[]'::jsonb)
  from bagyt_private.promos
  where counselor_id = (select auth.uid()) and completed_at is not null
    and exists (select 1 from bagyt_private.staff where id = (select auth.uid()) and role = 'counselor');
$$;

create function public.bagyt_staff_profile() returns jsonb
language sql set search_path = ''
as $$ select bagyt_private.profile(); $$;
create function public.bagyt_counselors() returns jsonb
language sql stable set search_path = ''
as $$ select bagyt_private.counselors(); $$;
create function public.bagyt_add_counselor(counselor_email text, display_name text) returns boolean
language sql set search_path = ''
as $$ select bagyt_private.add_counselor(counselor_email, display_name); $$;
create function public.bagyt_issue_promo(counselor uuid) returns text
language sql set search_path = ''
as $$ select bagyt_private.issue_promo(counselor); $$;
create function public.bagyt_promo_status(code text, receipt uuid) returns text
language sql stable set search_path = ''
as $$ select bagyt_private.promo_status(code, receipt); $$;
create function public.bagyt_submit_result(code text, receipt uuid, payload jsonb) returns boolean
language sql set search_path = ''
as $$ select bagyt_private.submit_result(code, receipt, payload); $$;
create function public.bagyt_counselor_results() returns jsonb
language sql stable set search_path = ''
as $$ select bagyt_private.counselor_results(); $$;

revoke execute on all functions in schema bagyt_private from public, anon, authenticated;
revoke execute on function public.bagyt_staff_profile(), public.bagyt_counselors(),
  public.bagyt_add_counselor(text, text), public.bagyt_issue_promo(uuid), public.bagyt_promo_status(text, uuid),
  public.bagyt_submit_result(text, uuid, jsonb), public.bagyt_counselor_results()
  from public, anon, authenticated;

grant execute on function bagyt_private.profile(), bagyt_private.counselors(),
  bagyt_private.add_counselor(text, text), bagyt_private.issue_promo(uuid), bagyt_private.counselor_results(),
  public.bagyt_staff_profile(), public.bagyt_counselors(),
  public.bagyt_add_counselor(text, text), public.bagyt_issue_promo(uuid), public.bagyt_counselor_results() to authenticated;
grant execute on function bagyt_private.promo_status(text, uuid),
  bagyt_private.submit_result(text, uuid, jsonb), public.bagyt_promo_status(text, uuid),
  public.bagyt_submit_result(text, uuid, jsonb) to anon, authenticated;

notify pgrst, 'reload schema';
