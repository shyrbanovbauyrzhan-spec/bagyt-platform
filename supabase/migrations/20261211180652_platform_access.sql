begin;

create function public.bagyt_platform_profile()
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object('name', p.display_name, 'role', p.role)
  from public.profiles p where p.id = (select auth.uid());
$$;

create function public.bagyt_platform_codes()
returns table (
  id uuid, module text, school text, counselor text, issued_at timestamptz,
  expires_at timestamptz, status text
)
language sql stable security definer set search_path = ''
as $$
  select c.id, c.module, s.name, p.display_name, c.issued_at, c.expires_at,
    case when c.revoked_at is not null then 'revoked'
         when c.redeemed_at is not null then 'used'
         when c.expires_at <= now() then 'expired' else 'available' end
  from public.codes c
  left join public.schools s on s.id = c.school_id
  left join public.profiles p on p.id = c.counselor_id
  join public.profiles actor on actor.id = (select auth.uid())
  where actor.role = 'admin' or (actor.role = 'counselor' and c.counselor_id = actor.id)
  order by c.issued_at desc, c.id
  limit 200;
$$;

create function public.bagyt_platform_recipients()
returns table (counselor_id uuid, counselor text, school_id uuid, school text)
language sql stable security definer set search_path = ''
as $$
  select distinct m.counselor_id, p.display_name, s.id, s.name
  from public.memberships m
  join public.profiles p on p.id = m.counselor_id and p.role = 'counselor'
  join public.schools s on s.id = m.school_id
  where exists (select 1 from public.profiles actor where actor.id = (select auth.uid()) and actor.role = 'admin')
  order by p.display_name, s.name, m.counselor_id, s.id;
$$;

create function public.bagyt_platform_issue(p_counselor uuid, p_school uuid, p_module text, p_count integer)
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
    select 1 from public.memberships m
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

create function public.bagyt_platform_redeem(p_code text)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  candidate public.codes%rowtype;
  normalized text := upper(btrim(p_code));
begin
  if normalized is null or normalized !~ '^BA-[0-9A-F]{32}$' then return null; end if;
  if not exists (select 1 from public.profiles where id = actor and role in ('student','adult')) then return null; end if;
  select c.* into candidate from public.codes c
  join public.memberships m on m.counselor_id = c.counselor_id and m.school_id = c.school_id
  where m.student_id = actor and c.token_hash = sha256(convert_to(normalized, 'UTF8'))
  for update of c;
  if not found or candidate.revoked_at is not null or candidate.expires_at <= now() then return null; end if;
  if candidate.redeemed_by = actor then return candidate.module; end if;
  if candidate.redeemed_by is not null then return null; end if;
  update public.codes set redeemed_by = actor, redeemed_at = now() where id = candidate.id;
  return candidate.module;
end;
$$;

create function public.bagyt_platform_revoke(p_id uuid)
returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  update public.codes c set revoked_at = now()
  where c.id = p_id and c.revoked_at is null and exists (
    select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin'
  );
  return found;
end;
$$;

revoke execute on function public.bagyt_platform_profile(), public.bagyt_platform_codes(),
  public.bagyt_platform_recipients(), public.bagyt_platform_issue(uuid, uuid, text, integer),
  public.bagyt_platform_redeem(text), public.bagyt_platform_revoke(uuid)
  from public, anon, authenticated;
grant execute on function public.bagyt_platform_profile(), public.bagyt_platform_codes(),
  public.bagyt_platform_recipients(), public.bagyt_platform_issue(uuid, uuid, text, integer),
  public.bagyt_platform_redeem(text), public.bagyt_platform_revoke(uuid)
  to authenticated;

commit;
