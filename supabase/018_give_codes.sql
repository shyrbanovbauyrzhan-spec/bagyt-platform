-- Career counsellors give the codes out themselves: one for a student or a group with one link, from the codes the admin gave them.
--
-- A counsellor's codes that are not given yet are their stock. Giving takes codes out of it, with a name for the student
-- or the group and the tests chosen for them; codes that nobody has opened can be taken back into the stock.
-- The admin gives without a stock. The search of the admin takes a name and a code together.
-- Run once in Supabase before the site release that has it, after 017. Running it again is safe.
set search_path = public, extensions;

alter table qabilet_codes add column if not exists given_at timestamptz;      -- when a counsellor gave it out; null = still in the stock
alter table qabilet_codes add column if not exists stock_tests text[];        -- the tests it had in the stock, for taking it back

-- Codes whose link is already in use were given out.
update qabilet_codes q set given_at = pc.created_at
  from promo_codes pc
 where pc.code = q.code and pc.owner_id is not null and q.given_at is null and pc.assigned_to is distinct from pc.owner_id
   and exists (select 1 from qabilet_codes q2 join promo_codes p2 on p2.code = q2.code
                where q2.batch = q.batch and p2.owner_id = pc.owner_id and p2.assigned_to is not null and p2.assigned_to <> p2.owner_id);

-- Gives p_qty codes for the chosen tests: a new group, or more places in the group p_batch, which keeps its tests and name.
create or replace function public.counselor_give(p_qty int, p_tests text[] default null, p_note text default '', p_batch text default null)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare who uuid := auth.uid(); b text := coalesce(p_batch, encode(gen_random_bytes(6), 'hex')); like_this record; picked text[]; at timestamptz := now();
begin
  if coalesce(my_role()::text, '') not in ('counselor', 'admin') then raise exception 'not allowed'; end if;
  if p_qty is null or p_qty not between 1 and 500 then raise exception 'BAD_COUNT'; end if;
  if p_batch is not null then
    select pc.allowed_tests, q.note, q.given_at into like_this from qabilet_codes q join promo_codes pc on pc.code = q.code
     where q.batch = p_batch and pc.owner_id = who and q.given_at is not null order by pc.code limit 1;
    if not found then raise exception 'NOT_FOUND'; end if;
    p_tests := like_this.allowed_tests; p_note := like_this.note; at := like_this.given_at;
  end if;
  if coalesce(cardinality(p_tests), 0) < 1 then raise exception 'INVALID_TEST_SCOPE'; end if;
  if is_admin() then
    picked := array(select * from admin_issue_counselor_codes(who, p_tests, p_qty, 365));
  else
    -- Codes that open the fewest other tests go first, so that the wider ones stay in the stock.
    picked := array(select pc.code from promo_codes pc join qabilet_codes q on q.code = pc.code
                     where pc.owner_id = who and q.given_at is null and pc.assigned_to is null and pc.activated_at is null and not pc.revoked
                       and pc.sign_in and pc.allowed_tests @> p_tests
                     order by cardinality(pc.allowed_tests), pc.created_at, pc.code limit p_qty for update of pc skip locked);
    if cardinality(picked) < p_qty then raise exception 'NO_CODES'; end if;
  end if;
  update qabilet_codes q set batch = b, note = left(trim(coalesce(p_note, '')), 120), given_at = at, stock_tests = pc.allowed_tests
    from promo_codes pc where pc.code = q.code and q.code = any(picked);
  update promo_codes set allowed_tests = p_tests, kind = case when p_tests = array['qabilet'] then 'qabilet'::promo_kind else 'tests'::promo_kind end
   where code = any(picked);
  return query select unnest(picked);
end $$;

-- Takes the codes of a group (or one code) that nobody has opened back into the counsellor's stock.
-- They get new values, so a link sent earlier no longer opens them. Returns how many came back.
create or replace function public.counselor_take_back(p_batch text default null, p_code text default null)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare one record; fresh text; b text := encode(gen_random_bytes(6), 'hex'); n int := 0;
begin
  if coalesce(my_role()::text, '') not in ('counselor', 'admin') then raise exception 'not allowed'; end if;
  for one in select pc.code, coalesce(q.stock_tests, pc.allowed_tests) as tests from promo_codes pc join qabilet_codes q on q.code = pc.code
              where (q.batch = p_batch or q.code = p_code) and q.given_at is not null and pc.owner_id is not null and (pc.owner_id = auth.uid() or is_admin())
                and pc.assigned_to is null and pc.activated_at is null and not pc.revoked order by pc.code for update of pc loop
    fresh := free_code();
    update promo_codes set code = fresh, allowed_tests = one.tests,
           kind = case when one.tests = array['qabilet'] then 'qabilet'::promo_kind else 'tests'::promo_kind end where code = one.code;
    update qabilet_codes set batch = b, note = '', given_at = null, stock_tests = null where code = fresh;
    n := n + 1;
  end loop;
  return n;
end $$;

-- counselor_codes() of 016 with the name written when giving, and whether the code is given out.
create or replace function public.counselor_code_list(p_counselor uuid default null)
returns table(code text, batch text, tests text[], created_at timestamptz, activated_at timestamptz, person uuid, own boolean, mine boolean,
              first_name text, last_name text, done text[], last_done timestamptz, note text, given boolean)
language sql stable security definer set search_path = public, extensions as $$
  select c.code, c.batch, c.tests, coalesce(q.given_at, c.created_at), c.activated_at, c.person, c.own, c.mine, c.first_name, c.last_name, c.done, c.last_done,
         coalesce(q.note, ''), q.given_at is not null or c.activated_at is not null
    from counselor_codes(p_counselor) c left join qabilet_codes q on q.code = c.code
   order by 4 desc, c.batch, c.activated_at desc nulls last, c.code;
$$;

-- As in 016, and new places in a group a counsellor has given out are given out too.
create or replace function public.admin_add_codes(p_batch text, p_qty int)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare like_this record; c text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  select pc.kind, pc.allowed_tests, pc.expanded_test_scope, pc.valid_days, pc.owner_id, pc.created_at, q.note, q.given_at, q.stock_tests into like_this
    from qabilet_codes q join promo_codes pc on pc.code = q.code where q.batch = p_batch order by pc.sign_in desc, pc.code limit 1;
  if not found then raise exception 'NOT_FOUND'; end if;
  for c in select * from admin_create_qabilet_codes(p_qty, like_this.valid_days, like_this.note) loop
    update promo_codes set kind = like_this.kind, allowed_tests = like_this.allowed_tests, expanded_test_scope = like_this.expanded_test_scope,
           owner_id = like_this.owner_id, created_at = like_this.created_at where code = c;
    update qabilet_codes set batch = p_batch, given_at = like_this.given_at, stock_tests = like_this.stock_tests where code = c;
    return next c;
  end loop;
end $$;

-- As in 014, and a word of the search may be the beginning of the code (four signs or more), so a name and a code work together.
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
                         where ' ' || name_key(p.first_name || ' ' || coalesce(p.last_name, '')) not like '% ' || w || '%'
                           and not (length(regexp_replace(w, '[^A-Za-z0-9]', '', 'g')) >= 4 and coalesce(replace(pc.code, '-', ''), '') like upper(regexp_replace(w, '[^A-Za-z0-9]', '', 'g')) || '%'))
            or (p_query ~ '^[A-Za-z0-9 -]+$' and replace(pc.code, '-', '') = upper(regexp_replace(p_query, '[^A-Za-z0-9]', '', 'g'))))
     order by p.last_name, p.first_name, p.id
     limit case when p_slug is null then 30 end;
end $$;

-- As in 014 and 016, and the link #/q/CODE also lets in somebody who came by a group link (#/s/SLUG): the admin sends it
-- to a student who has lost the way back to their results.
create or replace function public.qabilet_code_state(p_code text) returns text
language sql stable security definer set search_path = public, extensions as $$
  select coalesce((select case when pc.assigned_to is null and pc.activated_at is null then 'new' else 'used' end
                     from promo_codes pc
                    where pc.code = clean_code(p_code) and not pc.revoked
                      and (exists (select 1 from qabilet_codes q where q.code = pc.code) or (pc.sign_in and pc.assigned_to is not null))), 'none');
$$;
create or replace function public.code_info(p_code text)
returns table(state text, tests text[], counselor boolean, student boolean)
language sql stable security definer set search_path = public, extensions as $$
  select i.state, i.tests, coalesce(pc.owner_id is not null, false), coalesce(pc.link is not null or (pc.owner_id is not null and 'anketa' = any(pc.allowed_tests)), false)
    from person_code_info(p_code) i
    left join promo_codes pc on i.state <> 'none' and pc.code = clean_code(p_code);
$$;

-- As in 016, but never a code that was already given out by a link.
create or replace function public.grant_access(p_person uuid, p_kind promo_kind, p_days int, p_tests text[] default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if not (is_my_student(p_person) or is_admin()) then raise exception 'not your student'; end if;
  if p_kind = 'tests' and p_tests is not null and not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype']::text[]) then
    raise exception 'INVALID_TEST_SCOPE';
  end if;
  select code into c from promo_codes
   where owner_id = auth.uid() and kind = p_kind and assigned_to is null and not revoked
     and not exists (select 1 from qabilet_codes q where q.code = promo_codes.code and q.given_at is not null)
   order by created_at, code desc limit 1 for update skip locked;
  if c is null then raise exception 'NO_CODES'; end if;
  update promo_codes set assigned_to = p_person, valid_days = p_days, allowed_tests = p_tests, sign_in = false,
         expanded_test_scope = (p_kind = 'tests' and p_tests is not null),
         activated_at = now(), expires_at = now() + make_interval(days => p_days)
   where code = c;
  return c;
end $$;

revoke execute on function public.counselor_give(int, text[], text, text), public.counselor_take_back(text, text), public.counselor_code_list(uuid) from public, anon;
grant execute on function public.counselor_give(int, text[], text, text), public.counselor_take_back(text, text), public.counselor_code_list(uuid) to authenticated;
