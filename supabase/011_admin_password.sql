-- The admin can sign in with a password alone. The password is never in the site's code: it is checked here,
-- and only its hash is stored. The admin sets it on the site (Admin page) after signing in with Google once.
-- Run once in Supabase before the site release that has the password form. Running it again is safe.
set search_path = public, extensions;

-- At most one row. No policies: nobody can read or change these tables through the site.
create table if not exists public.admin_password (
  only_row boolean primary key default true check (only_row),
  user_id uuid not null references auth.users(id) on delete cascade,
  hash text not null,
  changed_at timestamptz not null default now());
create table if not exists public.admin_password_misses (
  at timestamptz not null default now(),
  ip text);
create index if not exists admin_password_misses_at on public.admin_password_misses(at);
alter table public.admin_password enable row level security;
alter table public.admin_password_misses enable row level security;
revoke all on public.admin_password, public.admin_password_misses from anon, authenticated;

-- Sets or changes the password and signs the admin out on every other device.
create or replace function public.admin_set_password(p_password text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  -- bcrypt reads only the first 72 bytes.
  if length(coalesce(p_password, '')) < 8 or octet_length(p_password) > 72 then raise exception 'BAD_LENGTH'; end if;
  insert into admin_password(user_id, hash) values (auth.uid(), crypt(p_password, gen_salt('bf', 10)))
    on conflict (only_row) do update set user_id = excluded.user_id, hash = excluded.hash, changed_at = now();
  delete from auth.sessions where user_id = auth.uid() and id::text is distinct from auth.jwt() ->> 'session_id';
end $$;

-- Right password: a one-time token that the site exchanges for a normal session, as a sign-in letter does.
-- Limits on wrong tries: 5 in 15 minutes from one address; 30 an hour and 100 a day from everywhere.
-- Every outcome is returned, not raised: an exception would also undo the record of the wrong try.
create or replace function public.admin_enter(p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare
  headers json := nullif(current_setting('request.headers', true), '')::json;
  from_ip text := left(coalesce(headers ->> 'cf-connecting-ip', trim(split_part(headers ->> 'x-forwarded-for', ',', 1)), ''), 60);
  saved admin_password; token text;
begin
  -- One try at a time, so that parallel tries cannot get past the limits.
  if not pg_try_advisory_xact_lock(hashtext('admin_enter')) then return '{"status":"busy"}'; end if;
  delete from admin_password_misses where at < now() - interval '1 day';
  if (select count(*) filter (where ip = from_ip and at > now() - interval '15 minutes') >= 5
          or count(*) filter (where at > now() - interval '1 hour') >= 30
          or count(*) >= 100 from admin_password_misses) then return '{"status":"wait"}'; end if;
  select * into saved from admin_password;
  if not found then return '{"status":"not_set"}'; end if;
  if octet_length(coalesce(p_password, '')) not between 1 and 72 or crypt(p_password, saved.hash) <> saved.hash
     or not exists (select 1 from profiles where id = saved.user_id and role = 'admin') then
    insert into admin_password_misses(ip) values (from_ip);
    return '{"status":"wrong"}';
  end if;
  token := encode(gen_random_bytes(32), 'hex');
  update auth.users set recovery_token = token, recovery_sent_at = now() where id = saved.user_id;
  delete from auth.one_time_tokens where user_id = saved.user_id and token_type = 'recovery_token';
  insert into auth.one_time_tokens(id, user_id, token_type, token_hash, relates_to, expires_at)
    select gen_random_uuid(), id, 'recovery_token', token, coalesce(email, ''), now() + interval '5 minutes' from auth.users where id = saved.user_id;
  return jsonb_build_object('status', 'ok', 'token', token);
end $$;

-- Tells the admin page whether a password has been set, and when.
create or replace function public.admin_password_set_at()
returns timestamptz language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return (select changed_at from admin_password);
end $$;

revoke all on function public.admin_set_password(text), public.admin_password_set_at(), public.admin_enter(text) from public, anon;
grant execute on function public.admin_set_password(text), public.admin_password_set_at() to authenticated;
grant execute on function public.admin_enter(text) to anon, authenticated;
