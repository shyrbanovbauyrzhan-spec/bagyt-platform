begin;

create table public.school_counselors (
  school_id uuid not null references public.schools(id),
  counselor_id uuid not null references public.profiles(id),
  primary key (school_id, counselor_id)
);
alter table public.school_counselors enable row level security;
revoke all on public.school_counselors from anon, authenticated;
insert into public.school_counselors (school_id, counselor_id)
select distinct school_id, counselor_id from public.memberships where school_id is not null;

create function bagyt_private.platform_activate_admin()
returns void language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  legacy jsonb;
begin
  if actor is null then return; end if;
  legacy := bagyt_private.profile();
  if legacy->>'role' = 'admin' then
    insert into public.profiles (id, role, display_name)
    values (actor, 'admin', legacy->>'name')
    on conflict (id) do nothing;
  end if;
end;
$$;

create or replace function public.bagyt_platform_profile()
returns jsonb
language plpgsql security invoker set search_path = ''
as $$
declare
  result jsonb;
begin
  select jsonb_build_object('name', display_name, 'role', role) into result
  from public.profiles where id = (select auth.uid());
  if result is not null then return result; end if;
  perform bagyt_private.platform_activate_admin();
  select jsonb_build_object('name', display_name, 'role', role) into result
  from public.profiles where id = (select auth.uid());
  return result;
end;
$$;

create function bagyt_private.platform_assign_school(p_school text, p_email text, p_name text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  counselor uuid;
  school uuid;
  name text := btrim(p_school);
begin
  if not exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin') then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;
  if coalesce(char_length(name), 0) not between 1 and 150
    or coalesce(char_length(btrim(p_name)), 0) not between 1 and 100 then
    raise exception 'Invalid school or counselor name' using errcode = '22023';
  end if;
  select id into counselor from auth.users
  where lower(email) = lower(btrim(p_email)) and email_confirmed_at is not null;
  if not found then return false; end if;
  insert into public.profiles (id, role, display_name)
  values (counselor, 'counselor', btrim(p_name))
  on conflict (id) do nothing;
  if not exists (select 1 from public.profiles where id = counselor and role = 'counselor') then
    return false;
  end if;
  insert into public.schools as s (name) values (name)
  on conflict on constraint schools_name_key do update set name = excluded.name
  returning s.id into school;
  insert into public.school_counselors (school_id, counselor_id) values (school, counselor)
  on conflict do nothing;
  return true;
end;
$$;

alter table public.schools add constraint schools_name_key unique (name);

create function public.bagyt_platform_assign_school(p_school text, p_email text, p_name text)
returns boolean language sql security invoker set search_path = ''
as $$ select bagyt_private.platform_assign_school(p_school, p_email, p_name); $$;

create or replace function public.bagyt_platform_recipients()
returns table (counselor_id uuid, counselor text, school_id uuid, school text)
language sql stable security definer set search_path = ''
as $$
  select m.counselor_id, p.display_name, s.id, s.name
  from public.school_counselors m
  join public.profiles p on p.id = m.counselor_id and p.role = 'counselor'
  join public.schools s on s.id = m.school_id
  where exists (select 1 from public.profiles actor where actor.id = (select auth.uid()) and actor.role = 'admin')
  order by p.display_name, s.name, m.counselor_id, s.id;
$$;

create or replace function public.bagyt_platform_issue(p_counselor uuid, p_school uuid, p_module text, p_count integer)
returns table (code text, expires_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  local_day date := (now() at time zone 'Asia/Almaty')::date;
  school_year integer := extract(year from local_day);
  expiration timestamptz;
  token text;
begin
  if not exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin') then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;
  if p_count is null or p_count not between 1 and 100 or p_module is null or p_module not in ('core', 'qabilet') then
    raise exception 'Invalid batch or module' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.school_counselors m
    join public.profiles p on p.id = m.counselor_id and p.role = 'counselor'
    where m.counselor_id = p_counselor and m.school_id = p_school
  ) then
    raise exception 'Counselor does not serve this school' using errcode = '22023';
  end if;
  if local_day >= make_date(school_year, 6, 1) then school_year := school_year + 1; end if;
  expiration := make_date(school_year, 6, 1)::timestamp at time zone 'Asia/Almaty';
  for item in 1..p_count loop
    token := 'BA-' || upper(replace(gen_random_uuid()::text, '-', ''));
    insert into public.codes(token_hash, issued_by, counselor_id, school_id, module, expires_at)
    values (sha256(convert_to(token, 'UTF8')), (select auth.uid()), p_counselor, p_school, p_module, expiration);
    code := token;
    expires_at := expiration;
    return next;
  end loop;
end;
$$;


revoke execute on function bagyt_private.platform_activate_admin(), bagyt_private.platform_assign_school(text, text, text),
  public.bagyt_platform_assign_school(text, text, text) from public, anon, authenticated;
grant execute on function bagyt_private.platform_activate_admin(), bagyt_private.platform_assign_school(text, text, text),
  public.bagyt_platform_assign_school(text, text, text) to authenticated;

commit;
