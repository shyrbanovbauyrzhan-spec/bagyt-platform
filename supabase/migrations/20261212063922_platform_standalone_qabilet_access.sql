begin;

create function bagyt_private.platform_issue_standalone(p_count integer)
returns table (code text, expires_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  local_day date := (now() at time zone 'Asia/Almaty')::date;
  school_year integer := extract(year from local_day);
  expiration timestamptz;
  token text;
begin
  if not exists (select 1 from public.profiles where id = actor and role = 'admin') then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;
  if p_count is null or p_count not between 1 and 100 then
    raise exception 'Invalid batch size' using errcode = '22023';
  end if;
  if local_day >= make_date(school_year, 6, 1) then
    school_year := school_year + 1;
  end if;
  expiration := make_date(school_year, 6, 1)::timestamp at time zone 'Asia/Almaty';
  for item in 1..p_count loop
    token := 'BA-' || upper(replace(gen_random_uuid()::text, '-', ''));
    insert into public.codes (token_hash, issued_by, module, expires_at)
    values (sha256(convert_to(token, 'UTF8')), actor, 'qabilet', expiration);
    code := token;
    expires_at := expiration;
    return next;
  end loop;
end;
$$;

create function public.bagyt_platform_issue_standalone(p_count integer)
returns table (code text, expires_at timestamptz)
language sql security invoker set search_path = ''
as $$ select * from bagyt_private.platform_issue_standalone(p_count); $$;

create function bagyt_private.platform_redeem(p_code text, p_standalone_only boolean)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  actor_role text;
  candidate public.codes%rowtype;
  normalized text := upper(btrim(p_code));
begin
  if normalized is null or normalized !~ '^BA-[0-9A-F]{32}$' then return null; end if;
  select role into actor_role from public.profiles where id = actor;
  if actor_role is null or actor_role not in ('student', 'adult') then return null; end if;

  select c.* into candidate
  from public.codes c
  where c.token_hash = sha256(convert_to(normalized, 'UTF8'))
    and (
      (c.module = 'qabilet' and c.school_id is null and c.counselor_id is null)
      or (
        not p_standalone_only and actor_role = 'student' and exists (
          select 1 from public.memberships m
          where m.student_id = actor
            and m.counselor_id = c.counselor_id and m.school_id = c.school_id
        )
      )
    )
  for update of c;
  if not found or candidate.revoked_at is not null or candidate.expires_at <= now() then return null; end if;
  if candidate.redeemed_by = actor then return candidate.module; end if;
  if candidate.redeemed_by is not null then return null; end if;
  update public.codes set redeemed_by = actor, redeemed_at = now() where id = candidate.id;
  return candidate.module;
end;
$$;

create or replace function public.bagyt_platform_redeem(p_code text)
returns text
language sql security invoker set search_path = ''
as $$ select bagyt_private.platform_redeem(p_code, false); $$;

create function public.bagyt_platform_redeem_standalone(p_code text)
returns text
language sql security invoker set search_path = ''
as $$ select bagyt_private.platform_redeem(p_code, true); $$;

create function bagyt_private.platform_entitlements()
returns table (module text, expires_at timestamptz, active boolean)
language sql stable security definer set search_path = ''
as $$
  select c.module, c.expires_at, c.expires_at > now() and c.revoked_at is null
  from public.codes c
  where c.redeemed_by = (select auth.uid())
  order by c.redeemed_at desc, c.id
  limit 100;
$$;

create function public.bagyt_platform_entitlements()
returns table (module text, expires_at timestamptz, active boolean)
language sql stable security invoker set search_path = ''
as $$ select * from bagyt_private.platform_entitlements(); $$;

revoke execute on function bagyt_private.platform_issue_standalone(integer),
  public.bagyt_platform_issue_standalone(integer), bagyt_private.platform_redeem(text, boolean),
  public.bagyt_platform_redeem(text), public.bagyt_platform_redeem_standalone(text),
  bagyt_private.platform_entitlements(),
  public.bagyt_platform_entitlements() from public, anon, authenticated;
grant execute on function bagyt_private.platform_issue_standalone(integer),
  public.bagyt_platform_issue_standalone(integer), bagyt_private.platform_redeem(text, boolean),
  public.bagyt_platform_redeem(text), public.bagyt_platform_redeem_standalone(text),
  bagyt_private.platform_entitlements(),
  public.bagyt_platform_entitlements() to authenticated;

commit;
