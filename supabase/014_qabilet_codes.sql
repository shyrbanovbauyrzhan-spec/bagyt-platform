-- Promo codes for the QABILET test alone, for adults, and QABILET inside the students' group links.
-- Run once in Supabase before the site release that has the QABILET codes page. Running it again is safe.
set search_path = public, extensions;

-- The codes themselves are rows of promo_codes, without an owner, so that grant_access() never gives them to a student.
-- The remark stays here because a person can read their own row of promo_codes.
create table if not exists qabilet_codes (
  code        text primary key references promo_codes(code) on delete cascade on update cascade,
  note        text not null default '',
  created_by  uuid references profiles(id) on delete set null
);
alter table qabilet_codes enable row level security;  -- read and changed only through the functions below
revoke all on qabilet_codes from anon, authenticated;

create or replace function public.admin_create_qabilet_codes(p_qty int, p_days int, p_note text default '')
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; raw text; c text; bytes bytea;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if p_qty is null or p_qty not between 1 and 500 then raise exception 'BAD_COUNT'; end if;
  for i in 1..p_qty loop
    loop
      raw := '';
      bytes := gen_random_bytes(8);
      for k in 0..7 loop raw := raw || substr(letters, 1 + get_byte(bytes, k) % 31, 1); end loop;
      c := left(raw, 4) || '-' || right(raw, 4);
      exit when not exists (select 1 from promo_codes pc where pc.code = c);
    end loop;
    insert into promo_codes(code, kind, allowed_tests, valid_days, sign_in) values (c, 'qabilet', array['qabilet'], p_days, true);
    insert into qabilet_codes(code, note, created_by) values (c, left(trim(coalesce(p_note, '')), 120), auth.uid());
    return next c;
  end loop;
end $$;

-- Every QABILET code, the newest first: who opened it and how far they are.
create or replace function public.admin_qabilet_codes()
returns table(code text, note text, created_at timestamptz, valid_days int, activated_at timestamptz, expires_at timestamptz,
              person uuid, first_name text, last_name text, phone text, progress int, completed_at timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select pc.code, q.note, pc.created_at, pc.valid_days, pc.activated_at, pc.expires_at,
           pc.assigned_to, p.first_name, p.last_name, sc.phone, ts.progress::int, ts.completed_at
      from qabilet_codes q
      join promo_codes pc on pc.code = q.code
      left join profiles p on p.id = pc.assigned_to
      left join student_contacts sc on sc.user_id = pc.assigned_to
      left join lateral (select s.progress, s.completed_at from test_sessions s
                          where s.user_id = pc.assigned_to and s.test_key = 'qabilet' and s.status <> 'reset'
                          order by s.completed_at desc nulls last, s.started_at desc limit 1) ts on true
     order by pc.created_at desc, pc.code;
end $$;

create or replace function public.clean_code(p text) returns text
language sql immutable set search_path = public as $$
  select left(c, 4) || '-' || substr(c, 5) from (select upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')) c) x;
$$;

-- What the person holding a code may know before writing their name: 'new', 'used' or 'none'.
create or replace function public.qabilet_code_state(p_code text) returns text
language sql stable security definer set search_path = public, extensions as $$
  select coalesce((select case when pc.assigned_to is null and pc.activated_at is null then 'new' else 'used' end
                     from promo_codes pc join qabilet_codes q on q.code = pc.code
                    where pc.code = clean_code(p_code) and not pc.revoked), 'none');
$$;

-- Makes the account behind a code, the same way as claim_code() in 007, for an adult.
-- p_key comes from the person's device: when a slow connection repeats the request, it succeeds again.
create or replace function public.claim_qabilet_code(p_code text, p_key uuid, p_first text, p_last text, p_lang text, p_phone text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare pc promo_codes; raw text; mail text; uid uuid := gen_random_uuid();
        tel text := left(regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g'), 20);
begin
  p_first := left(trim(p_first), 40); p_last := left(trim(p_last), 60);
  if coalesce(p_first, '') = '' or coalesce(p_last, '') = '' or p_key is null then raise exception 'FILL_REQUIRED'; end if;
  select c.* into pc from promo_codes c join qabilet_codes q on q.code = c.code
   where c.code = clean_code(p_code) and not c.revoked for update of c;
  if not found then raise exception 'CODE_INVALID'; end if;
  if pc.activated_at is not null or pc.assigned_to is not null then
    if pc.claim_key = p_key and pc.assigned_to is not null then return pc.code; end if;
    raise exception 'CODE_USED';
  end if;
  raw := replace(pc.code, '-', '');
  mail := lower(raw) || '@kod.bagyt.invalid';
  insert into auth.users(instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', mail, crypt(raw, gen_salt('bf', 6)), now(),
      '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
  insert into auth.identities(id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, 'email',
      jsonb_build_object('sub', uid::text, 'email', mail, 'email_verified', true), now(), now(), now());
  update profiles set role = 'adult', first_name = p_first, last_name = p_last, consent_at = now(),
         lang = case when p_lang in ('kk', 'ru', 'en') then p_lang else 'kk' end
   where id = uid;
  update promo_codes set assigned_to = uid, claim_key = p_key, activated_at = now(),
         expires_at = now() + make_interval(days => coalesce(valid_days, 365))
   where code = pc.code;
  if length(tel) >= 5 then insert into student_contacts(user_id, phone) values (uid, tel); end if;
  return pc.code;
end $$;

-- A code entered in somebody's existing account is no longer a login of its own:
-- deleting such a code must never delete that account.
create or replace function public.redeem_code(p_code text)
returns promo_kind language plpgsql security definer set search_path = public, extensions as $$
declare pc promo_codes;
begin
  select * into pc from promo_codes where code = upper(p_code) and not revoked for update;
  if not found then raise exception 'CODE_INVALID'; end if;
  if pc.assigned_to is not null and pc.assigned_to <> auth.uid() then raise exception 'CODE_USED'; end if;
  update promo_codes set assigned_to = auth.uid(), sign_in = sign_in and assigned_to is not null,
         activated_at = coalesce(activated_at, now()),
         expires_at = coalesce(expires_at, now() + make_interval(days => coalesce(valid_days,30)))
   where code = pc.code;
  return pc.kind;
end $$;

-- A group link may hold QABILET beside the questionnaire, so a 'tests' code that names it opens it.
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
               or (expanded_test_scope and p_test = any(allowed_tests) and p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype', 'qabilet'))
             ))
             or (p_kind = 'qabilet' and p_test = 'qabilet')
           )
         )
       )
  );
$$;

-- As in 007, with QABILET among the tests a link may hold.
create or replace function public.admin_create_link(p_name text, p_tests text[], p_max int, p_days int)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare s text := encode(gen_random_bytes(4), 'hex');
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if coalesce(trim(p_name), '') = '' then raise exception 'NAME'; end if;
  if cardinality(p_tests) < 2 or not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype', 'qabilet']::text[])
     or not 'anketa' = any(p_tests) then raise exception 'INVALID_TEST_SCOPE'; end if;
  insert into code_links(slug, name, tests, max_codes, valid_days, created_by)
  values (s, left(trim(p_name), 80), p_tests, p_max, p_days, auth.uid());
  return s;
end $$;

-- As in 013, with QABILET among the tests a link may hold.
create or replace function public.admin_edit_link(p_slug text, p_name text, p_tests text[], p_max int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare l code_links;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if coalesce(trim(p_name), '') = '' then raise exception 'NAME'; end if;
  if coalesce(cardinality(p_tests), 0) < 2 or not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype', 'qabilet']::text[])
     or not 'anketa' = any(p_tests) then raise exception 'INVALID_TEST_SCOPE'; end if;
  select * into l from code_links where slug = p_slug for update;  -- nobody can join while this runs
  if not found then raise exception 'NOT_FOUND'; end if;
  if p_max is null or p_max < greatest(l.used, 1) or p_max > 20000 then raise exception 'BAD_COUNT'; end if;
  update code_links set name = left(trim(p_name), 80), tests = p_tests, max_codes = p_max where slug = p_slug;
  if l.tests is distinct from p_tests then
    update promo_codes set allowed_tests = p_tests where link = p_slug and sign_in;
  end if;
end $$;

-- As in 010, and a person with a QABILET code is found with that code and test.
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
                          where c.assigned_to = p.id and (c.kind = 'tests' or c.sign_in)
                          order by c.sign_in desc, c.created_at desc limit 1) pc on true
     where p.role in ('student', 'adult') and p.consent_at is not null
       and (p_slug is null or pc.link = p_slug)
       and (not exists (select 1 from unnest(words) w
                         where ' ' || name_key(p.first_name || ' ' || coalesce(p.last_name, '')) not like '% ' || w || '%')
            or replace(pc.code, '-', '') = upper(regexp_replace(p_query, '[^A-Za-z0-9]', '', 'g')))
     order by p.last_name, p.first_name, p.id
     limit case when p_slug is null then 30 end;
end $$;

revoke execute on function public.admin_create_qabilet_codes(int, int, text), public.admin_qabilet_codes() from public, anon;
grant execute on function public.admin_create_qabilet_codes(int, int, text), public.admin_qabilet_codes() to authenticated;
revoke execute on function public.qabilet_code_state(text), public.claim_qabilet_code(text, uuid, text, text, text, text) from public;
grant execute on function public.qabilet_code_state(text), public.claim_qabilet_code(text, uuid, text, text, text, text) to anon, authenticated;
