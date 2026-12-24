-- Personal promo codes with any chosen tests, for people outside the student groups. They work like the QABILET codes
-- of 014: rows of promo_codes without an owner, remarked in qabilet_codes, opened at #/q/CODE by an adult.
-- A code made here has the kind 'tests', so the two lists stay apart.
-- Run once in Supabase before the site release that has the personal codes page. Running it again is safe.
set search_path = public, extensions;

create or replace function public.admin_create_person_codes(p_tests text[], p_qty int, p_days int, p_note text default '')
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if coalesce(cardinality(p_tests), 0) < 1 or not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype', 'qabilet']::text[]) then
    raise exception 'INVALID_TEST_SCOPE';
  end if;
  for c in select * from admin_create_qabilet_codes(p_qty, p_days, p_note) loop
    update promo_codes set kind = 'tests', allowed_tests = p_tests, expanded_test_scope = true where code = c;
    return next c;
  end loop;
end $$;

-- Every personal code, the newest first: its tests, who opened it and which tests they have finished.
create or replace function public.admin_person_codes()
returns table(code text, note text, tests text[], created_at timestamptz, activated_at timestamptz,
              person uuid, first_name text, last_name text, phone text, done text[], last_done timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select pc.code, q.note, pc.allowed_tests, pc.created_at, pc.activated_at, pc.assigned_to, p.first_name, p.last_name, sc.phone, ts.done, ts.last_done
      from qabilet_codes q
      join promo_codes pc on pc.code = q.code
      left join profiles p on p.id = pc.assigned_to
      left join student_contacts sc on sc.user_id = pc.assigned_to
      left join lateral (select coalesce(array_agg(distinct s.test_key), '{}') as done, max(s.completed_at) as last_done from test_sessions s
                          where s.user_id = pc.assigned_to and s.status = 'completed' and s.test_key = any(pc.allowed_tests)) ts on true
     where pc.kind = 'tests'
     order by pc.created_at desc, pc.code;
end $$;

-- What the person holding a code may know before writing their name: 'new', 'used' or 'none', and the tests it opens.
create or replace function public.person_code_info(p_code text)
returns table(state text, tests text[])
language sql stable security definer set search_path = public, extensions as $$
  select s.state, case when s.state = 'new' then (select pc.allowed_tests from promo_codes pc where pc.code = clean_code(p_code)) end
    from (select qabilet_code_state(p_code) as state) s;
$$;

-- As in 014, without the personal codes.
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
     where pc.kind = 'qabilet'
     order by pc.created_at desc, pc.code;
end $$;

revoke execute on function public.admin_create_person_codes(text[], int, int, text), public.admin_person_codes() from public, anon;
grant execute on function public.admin_create_person_codes(text[], int, int, text), public.admin_person_codes() to authenticated;
revoke execute on function public.person_code_info(text) from public;
grant execute on function public.person_code_info(text) to anon, authenticated;
