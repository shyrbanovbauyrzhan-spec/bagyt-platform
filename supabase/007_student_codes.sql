-- Student codes: one link gives every student a code of their own, the code is the whole login (no email),
-- and the admin finds results by name.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run. Running it again is safe.
-- It also contains 006_enneagram_required.sql, so that file does not have to be run separately.
set search_path = public, extensions;

alter table promo_codes add column if not exists sign_in boolean not null default false;  -- the code is also the login
alter table profiles    add column if not exists live_ok boolean;                          -- agreed to a review on air

-- Without these every page reads whole tables once there are a thousand students.
create index if not exists test_sessions_user   on test_sessions(user_id, test_key);
create index if not exists promo_codes_assigned on promo_codes(assigned_to);
create index if not exists promo_codes_owner    on promo_codes(owner_id);
create index if not exists profiles_counselor   on profiles(counselor_id);

-- Every test code opens the five required tests.
create or replace function public.has_access(p_kind promo_kind, p_test text default null)
returns boolean language sql stable security definer set search_path = public, extensions as $$
  select is_admin() or exists(
    select 1 from promo_codes
     where assigned_to = auth.uid() and kind = p_kind and not revoked
       and expires_at > now()
       and (
         p_test is null
         or (
           (allowed_tests is null or p_test = any(allowed_tests))
           and (
             (p_kind = 'tests' and (
               p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner', 'enneagram')
               or (expanded_test_scope and p_test = any(allowed_tests) and p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype'))
             ))
             or (p_kind = 'qabilet' and p_test = 'qabilet')
           )
         )
       )
  );
$$;

-- One link for a whole group. Each student who opens it writes their name and gets a code of their own.
create table if not exists code_links (
  slug        text primary key,
  name        text not null,
  tests       text[] not null,
  max_codes   int  not null check (max_codes between 1 and 20000),
  used        int  not null default 0,
  valid_days  int  not null check (valid_days in (7,14,30,60,90,180,365)),
  open        boolean not null default true,
  created_by  uuid references profiles(id) on delete set null,
  created_at  timestamptz not null default now()
);
alter table code_links enable row level security;
drop policy if exists p_links_admin on code_links;
create policy p_links_admin on code_links for select using (is_admin());  -- changes only through the functions below
revoke all on code_links from anon, authenticated;
grant select on code_links to authenticated;

alter table promo_codes add column if not exists link text references code_links(slug) on delete set null;
alter table promo_codes add column if not exists claim_key uuid;
create unique index if not exists promo_codes_claim on promo_codes(claim_key);
create index if not exists promo_codes_link on promo_codes(link);

create or replace function public.admin_create_link(p_name text, p_tests text[], p_max int, p_days int)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare s text := encode(gen_random_bytes(4), 'hex');
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if coalesce(trim(p_name), '') = '' then raise exception 'NAME'; end if;
  if cardinality(p_tests) < 2 or not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype']::text[])
     or not 'anketa' = any(p_tests) then raise exception 'INVALID_TEST_SCOPE'; end if;
  insert into code_links(slug, name, tests, max_codes, valid_days, created_by)
  values (s, left(trim(p_name), 80), p_tests, p_max, p_days, auth.uid());
  return s;
end $$;

create or replace function public.admin_set_link(p_slug text, p_max int, p_open boolean)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  update code_links set max_codes = p_max, open = p_open where slug = p_slug;
end $$;

-- What a visitor may know about a link before writing their name.
create or replace function public.link_info(p_slug text)
returns table(name text, tests text[], available boolean)
language sql stable security definer set search_path = public, extensions as $$
  select l.name, l.tests, l.open and l.used < l.max_codes from code_links l where l.slug = p_slug;
$$;

-- Makes the code and its account. The address is not a real mailbox (.invalid never exists) and the password is
-- the code itself, so no email is ever sent. Codes use 31 characters without 0/O and 1/I/L.
-- p_key comes from the student's device: when a slow connection repeats the request, the same code comes back.
-- The hash is a light one (cost 6): the codes are random, and the usual cost of 10 lets only about 15 students
-- a second sign in on one processor core.
create or replace function public.claim_code(p_slug text, p_key uuid, p_first text, p_last text, p_school text,
  p_gender text, p_live boolean, p_lang text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare
  letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  raw text; new_code text; mail text; hash text; uid uuid; bytes bytea; l code_links;
begin
  p_first := left(trim(p_first), 40); p_last := left(trim(p_last), 60); p_school := left(trim(p_school), 120);
  if coalesce(p_first, '') = '' or coalesce(p_last, '') = '' or coalesce(p_school, '') = ''
     or p_gender is null or p_gender not in ('m', 'f') or p_key is null then raise exception 'FILL_REQUIRED'; end if;
  select pc.code into new_code from promo_codes pc where pc.claim_key = p_key and pc.link = p_slug;
  if found then return new_code; end if;
  loop
    raw := '';
    bytes := gen_random_bytes(8);
    for k in 0..7 loop raw := raw || substr(letters, 1 + get_byte(bytes, k) % 31, 1); end loop;
    new_code := left(raw, 4) || '-' || right(raw, 4);
    exit when not exists (select 1 from promo_codes pc where pc.code = new_code);
  end loop;
  hash := crypt(raw, gen_salt('bf', 6));
  -- The link's row is locked only from here on, and never gives out more codes than it holds.
  update code_links set used = used + 1 where slug = p_slug and open and used < max_codes returning * into l;
  if not found then
    raise exception '%', case when exists (select 1 from code_links c where c.slug = p_slug and c.open) then 'NO_CODES' else 'LINK_CLOSED' end;
  end if;
  uid := gen_random_uuid();
  mail := lower(raw) || '@kod.bagyt.invalid';
  insert into auth.users(instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', mail, hash, now(),
      '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
  insert into auth.identities(id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, 'email',
      jsonb_build_object('sub', uid::text, 'email', mail, 'email_verified', true), now(), now(), now());
  -- The on_auth_user_created trigger has made the profile.
  update profiles set first_name = p_first, last_name = p_last, school = p_school, gender = p_gender,
         live_ok = coalesce(p_live, false), consent_at = now(),
         lang = case when p_lang in ('kk', 'ru', 'en') then p_lang else 'kk' end
   where id = uid;
  insert into promo_codes(code, kind, owner_id, assigned_to, allowed_tests, expanded_test_scope,
      valid_days, activated_at, expires_at, sign_in, link, claim_key)
  values (new_code, 'tests', l.created_by, uid, l.tests, true,
      l.valid_days, now(), now() + make_interval(days => l.valid_days), true, p_slug, p_key);
  return new_code;
exception when unique_violation then
  -- The same request arrived twice at the same moment.
  select pc.code into new_code from promo_codes pc where pc.claim_key = p_key and pc.link = p_slug;
  if new_code is null then raise; end if;
  return new_code;
end $$;

-- "Әлия" and "Алия", "Нұрлан" and "Нурлан" are found by either spelling.
create or replace function public.name_key(p text) returns text
language sql immutable parallel safe set search_path = public as $$
  select translate(lower(coalesce(p, '')), 'әғқңөұүһіёй', 'агкноуухиеи');
$$;

-- Search by name in any word order, or by code; with p_slug, everyone who came by that link.
-- Without a link, fewer than two letters find nothing, so a screen shown on air never lists all students.
create or replace function public.admin_find_students(p_query text, p_slug text default null)
returns table(id uuid, first_name text, last_name text, grade int, school text, city text, live_ok boolean,
              code text, link_name text, tests text[], done text[], last_done timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
declare words text[];
begin
  if not is_admin() then raise exception 'admin only'; end if;
  words := array(select replace(replace(replace(w, '\', '\\'), '%', '\%'), '_', '\_')
                   from regexp_split_to_table(trim(name_key(p_query)), '\s+') w where w <> '');
  if p_slug is null and length(array_to_string(words, '')) < 2 then return; end if;
  return query
    select p.id, p.first_name, p.last_name, p.grade, p.school, p.city, p.live_ok, pc.code, pc.link_name, pc.allowed_tests,
           array(select distinct s.test_key from test_sessions s where s.user_id = p.id and s.status = 'completed'),
           (select max(s.completed_at) from test_sessions s where s.user_id = p.id and s.status = 'completed')
      from profiles p
      left join lateral (select c.code, c.allowed_tests, c.link, l.name as link_name
                           from promo_codes c left join code_links l on l.slug = c.link
                          where c.assigned_to = p.id and c.kind = 'tests'
                          order by c.created_at desc limit 1) pc on true
     where p.role in ('student', 'adult') and p.consent_at is not null
       and (p_slug is null or pc.link = p_slug)
       and (not exists (select 1 from unnest(words) w
                         where ' ' || name_key(p.first_name || ' ' || coalesce(p.last_name, '')) not like '% ' || w || '%')
            or replace(pc.code, '-', '') = upper(regexp_replace(p_query, '[^A-Za-z0-9]', '', 'g')))
     order by p.last_name, p.first_name, p.id
     limit case when p_slug is null then 30 end;
end $$;

-- How every link is going: codes given out and students who finished all tests of the link.
create or replace function public.admin_links()
returns table(slug text, name text, tests text[], max_codes int, used int, finished bigint, valid_days int, open boolean, created_at timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select l.slug, l.name, l.tests, l.max_codes, l.used,
           (select count(*) from promo_codes pc where pc.link = l.slug and l.tests <@
              array(select ts.test_key from test_sessions ts where ts.user_id = pc.assigned_to and ts.status = 'completed')),
           l.valid_days, l.open, l.created_at
      from code_links l order by l.created_at desc;
end $$;

revoke execute on function public.admin_create_link(text, text[], int, int), public.admin_set_link(text, int, boolean),
  public.admin_find_students(text, text), public.admin_links() from public, anon;
grant execute on function public.admin_create_link(text, text[], int, int), public.admin_set_link(text, int, boolean),
  public.admin_find_students(text, text), public.admin_links() to authenticated;
revoke execute on function public.claim_code(text, uuid, text, text, text, text, boolean, text), public.link_info(text) from public;
grant execute on function public.claim_code(text, uuid, text, text, text, text, boolean, text), public.link_info(text) to anon, authenticated;
