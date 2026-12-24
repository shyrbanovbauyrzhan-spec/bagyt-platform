-- Invitation links for career counsellors (#/k/SLUG). The admin sends a link, the person writes a name and is a counsellor
-- at once, with promo codes for their students. The link admits one person and is never a login: a code of their own,
-- made at that moment, is what they sign in with later, like a student's code.
-- The admin can switch a counsellor off and on again.
-- Run once in Supabase after 016. Running it again is safe.
set search_path = public, extensions;

create table if not exists counselor_invites (
  slug        text primary key default encode(gen_random_bytes(8), 'hex'),
  note        text not null default '',
  codes       int not null default 10 check (codes between 0 and 500),
  created_at  timestamptz not null default now(),
  created_by  uuid references profiles(id) on delete set null,
  used_at     timestamptz,
  claim_key   uuid,
  user_id     uuid references profiles(id) on delete set null,
  login_code  text
);
alter table counselor_invites enable row level security;  -- read and changed only through the functions below
revoke all on counselor_invites from anon, authenticated;

alter table profiles add column if not exists counselor_off boolean not null default false;

create or replace function public.free_code() returns text
language plpgsql volatile security definer set search_path = public, extensions as $$
declare letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; raw text; bytes bytea;
begin
  loop
    raw := '';
    bytes := gen_random_bytes(8);
    for k in 0..7 loop raw := raw || substr(letters, 1 + get_byte(bytes, k) % 31, 1); end loop;
    exit when not exists (select 1 from promo_codes pc where pc.code = left(raw, 4) || '-' || right(raw, 4))
          and not exists (select 1 from auth.users u where u.email = lower(raw) || '@kod.bagyt.invalid');
  end loop;
  return left(raw, 4) || '-' || right(raw, 4);
end $$;

create or replace function public.admin_invite_counselor(p_note text default '', p_codes int default 10)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare s text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if p_codes is null or p_codes not between 0 and 500 then raise exception 'BAD_COUNT'; end if;
  insert into counselor_invites(note, codes, created_by) values (left(trim(coalesce(p_note, '')), 120), p_codes, auth.uid()) returning slug into s;
  return s;
end $$;

-- Takes back an invitation that nobody has used.
create or replace function public.admin_cancel_invite(p_slug text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  delete from counselor_invites where slug = p_slug and used_at is null;
end $$;

-- The counsellors, also those switched off, and the invitations still waiting (their id is null).
create or replace function public.admin_counselors()
returns table(id uuid, slug text, first_name text, last_name text, nickname text, school text, note text, login_code text, switched_off boolean,
              created_at timestamptz, given int, opened int)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select p.id, null::text, p.first_name, p.last_name, p.nickname, p.school, i.note, i.login_code, p.counselor_off, p.created_at, c.given, c.opened
      from profiles p
      left join lateral (select v.note, v.login_code from counselor_invites v where v.user_id = p.id limit 1) i on true
      left join lateral (select count(*)::int as given, count(pc.assigned_to)::int as opened from promo_codes pc
                          where pc.owner_id = p.id and pc.kind in ('tests', 'qabilet') and not pc.revoked) c on true
     where p.role = 'counselor' or p.counselor_off
    union all
    select null, v.slug, null, null, null, null, v.note, null, false, v.created_at, v.codes, 0
      from counselor_invites v where v.used_at is null
     order by 10 desc;
end $$;

create or replace function public.counselor_invite_state(p_slug text) returns text
language sql stable security definer set search_path = public, extensions as $$
  select coalesce((select case when used_at is null then 'new' else 'used' end from counselor_invites where slug = p_slug), 'none');
$$;

-- Makes the counsellor's account and returns the code they sign in with. The same p_key gets the same answer again,
-- so a repeated request on a slow connection succeeds.
create or replace function public.claim_counselor_invite(p_slug text, p_key uuid, p_first text, p_last text, p_school text, p_lang text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare v counselor_invites; c text; raw text; mail text; uid uuid := gen_random_uuid(); b text := encode(gen_random_bytes(6), 'hex');
begin
  p_first := left(trim(p_first), 40); p_last := left(trim(p_last), 60);
  if coalesce(p_first, '') = '' or coalesce(p_last, '') = '' or p_key is null then raise exception 'FILL_REQUIRED'; end if;
  select * into v from counselor_invites where slug = p_slug for update;
  if not found then raise exception 'CODE_INVALID'; end if;
  if v.used_at is not null then
    if v.claim_key = p_key and v.used_at > now() - interval '1 hour' then return v.login_code; end if;
    raise exception 'CODE_USED';
  end if;
  c := free_code(); raw := replace(c, '-', ''); mail := lower(raw) || '@kod.bagyt.invalid';
  insert into auth.users(instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', mail, crypt(raw, gen_salt('bf', 6)), now(),
      '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
  insert into auth.identities(id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, 'email',
      jsonb_build_object('sub', uid::text, 'email', mail, 'email_verified', true), now(), now(), now());
  update profiles set role = 'counselor', first_name = p_first, last_name = p_last, school = nullif(left(trim(p_school), 120), ''), consent_at = now(),
         lang = case when p_lang in ('kk', 'ru', 'en') then p_lang else 'kk' end
   where id = uid;
  update counselor_invites set used_at = now(), claim_key = p_key, user_id = uid, login_code = c where slug = p_slug;
  for i in 1..v.codes loop
    raw := free_code();
    insert into promo_codes(code, kind, allowed_tests, expanded_test_scope, valid_days, sign_in, owner_id)
    values (raw, 'tests', array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'enneagram'], true, 365, true, uid);
    insert into qabilet_codes(code, created_by, batch) values (raw, v.created_by, b);
  end loop;
  return c;
end $$;

-- Off: the person stays signed in as an ordinary visitor and sees no student. On: everything is as before.
create or replace function public.admin_switch_counselor(p_user uuid, p_on boolean)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  update profiles set role = case when p_on then 'counselor'::user_role else 'adult'::user_role end, counselor_off = not p_on
   where id = p_user and (role = 'counselor' or counselor_off);
  if not found then raise exception 'NOT_FOUND'; end if;
end $$;

-- As in schema.sql, and nobody switched off can make themselves a counsellor again.
create or replace function public.guard_profile_update() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  if is_admin() then return new; end if;
  if new.role is distinct from old.role and not (old.role in ('student','adult') and new.role in ('student','adult','counselor')) then
    raise exception 'role change not allowed';
  end if;
  if new.counselor_off is distinct from old.counselor_off or (old.counselor_off and new.role is distinct from old.role) then raise exception 'not allowed'; end if;
  if new.is_editor is distinct from old.is_editor then raise exception 'not allowed'; end if;
  if auth.uid() = old.id then
    -- a student changing counselor must be re-confirmed
    if new.counselor_id is distinct from old.counselor_id then new.counselor_confirmed := false; end if;
    if new.counselor_confirmed and not old.counselor_confirmed then raise exception 'not allowed'; end if;
  end if;
  return new;
end $$;

-- As in schema.sql, but only for somebody who is a counsellor (or the admin) now.
create or replace function public.is_my_student(sid uuid) returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists(select 1 from profiles s join profiles me on me.id = auth.uid() and me.role in ('counselor', 'admin')
                where s.id = sid and s.counselor_id = me.id and s.counselor_confirmed);
$$;
alter policy p_profiles_read on profiles using (
  id = auth.uid() or is_admin() or (counselor_id = auth.uid() and (select my_role()) in ('counselor', 'admin'))
  or id = my_counselor_id()
  or (role = 'admin' and my_role() = 'counselor'));

revoke execute on function public.free_code() from public, anon, authenticated;
revoke execute on function public.admin_invite_counselor(text, int), public.admin_cancel_invite(text), public.admin_counselors(),
  public.admin_switch_counselor(uuid, boolean) from public, anon;
grant execute on function public.admin_invite_counselor(text, int), public.admin_cancel_invite(text), public.admin_counselors(),
  public.admin_switch_counselor(uuid, boolean) to authenticated;
revoke execute on function public.counselor_invite_state(text), public.claim_counselor_invite(text, uuid, text, text, text, text) from public;
grant execute on function public.counselor_invite_state(text), public.claim_counselor_invite(text, uuid, text, text, text, text) to anon, authenticated;
