-- One link for a whole batch of codes (#/b/BATCH), and codes for career counsellors.
--
-- Codes made together are a batch. Everybody who opens its link writes a name and gets the next free code of it,
-- without seeing or typing it. For the admin each batch is a folder: which codes are opened, by whom, with which result.
--
-- Codes for career counsellors: the admin gives a counsellor ten codes, the counsellor sends each student a link (#/q/CODE),
-- and both see the same list: opened or not, by whom, with which results. They are rows of promo_codes with an owner,
-- opened like the personal codes of 015. The student who opens one becomes a confirmed student of that counsellor.
-- Run once in Supabase before the site release that has the counsellor codes. Running it again is safe.
set search_path = public, extensions;

alter table qabilet_codes add column if not exists batch text;
create index if not exists qabilet_codes_batch on qabilet_codes(batch);

-- As in 014, and the codes made together share a batch.
create or replace function public.admin_create_qabilet_codes(p_qty int, p_days int, p_note text default '')
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; raw text; c text; bytes bytea; b text := encode(gen_random_bytes(6), 'hex');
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
    insert into qabilet_codes(code, note, created_by, batch) values (c, left(trim(coalesce(p_note, '')), 120), auth.uid(), b);
    return next c;
  end loop;
end $$;

-- More codes for a batch, so that its link takes more people.
create or replace function public.admin_add_codes(p_batch text, p_qty int)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare like_this record; c text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  select pc.kind, pc.allowed_tests, pc.expanded_test_scope, pc.valid_days, pc.owner_id, pc.created_at, q.note into like_this
    from qabilet_codes q join promo_codes pc on pc.code = q.code where q.batch = p_batch order by pc.sign_in desc, pc.code limit 1;
  if not found then raise exception 'NOT_FOUND'; end if;
  for c in select * from admin_create_qabilet_codes(p_qty, like_this.valid_days, like_this.note) loop
    update promo_codes set kind = like_this.kind, allowed_tests = like_this.allowed_tests, expanded_test_scope = like_this.expanded_test_scope,
           owner_id = like_this.owner_id, created_at = like_this.created_at where code = c;
    update qabilet_codes set batch = p_batch where code = c;
    return next c;
  end loop;
end $$;

-- Deletes the codes of a batch that nobody has opened, which closes its link. Whoever has started keeps everything.
create or replace function public.admin_close_batch(p_batch text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  delete from promo_codes pc using qabilet_codes q
   where q.code = pc.code and q.batch = p_batch and pc.assigned_to is null and pc.activated_at is null;
end $$;

-- The codes the admin gave out for QABILET ('qabilet') or for chosen tests ('tests'), without the counsellors' codes.
create or replace function public.admin_codes(p_kind promo_kind)
returns table(code text, batch text, note text, tests text[], created_at timestamptz, activated_at timestamptz, person uuid,
              first_name text, last_name text, phone text, progress int, done text[], last_done timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select pc.code, q.batch, q.note, pc.allowed_tests, pc.created_at, pc.activated_at, pc.assigned_to, p.first_name, p.last_name, sc.phone,
           ts.progress, coalesce(ts.done, '{}'), ts.last_done
      from qabilet_codes q
      join promo_codes pc on pc.code = q.code
      left join profiles p on p.id = pc.assigned_to
      left join student_contacts sc on sc.user_id = pc.assigned_to
      left join lateral (select max(s.progress)::int as progress, array_agg(distinct s.test_key) filter (where s.status = 'completed') as done,
                                max(s.completed_at) filter (where s.status = 'completed') as last_done
                           from test_sessions s where s.user_id = pc.assigned_to and s.status <> 'reset' and s.test_key = any(pc.allowed_tests)) ts on true
     where pc.kind = p_kind and pc.owner_id is null
     order by pc.created_at desc, q.batch, pc.activated_at desc nulls last, pc.code;
end $$;

create or replace function public.admin_issue_counselor_codes(p_counselor uuid, p_tests text[], p_qty int, p_days int, p_request uuid default null)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if not exists (select 1 from profiles where id = p_counselor and role in ('counselor', 'admin')) then raise exception 'NOT_FOUND'; end if;
  if p_request is not null then
    update promo_requests set status = 'approved', decided_at = now() where id = p_request and counselor_id = p_counselor and status = 'pending';
    if not found then raise exception 'CHANGED'; end if;
  end if;
  for c in select * from admin_create_person_codes(p_tests, p_qty, p_days) loop
    update promo_codes set owner_id = p_counselor, kind = case when p_tests = array['qabilet'] then 'qabilet'::promo_kind else kind end where code = c;
    return next c;
  end loop;
end $$;

-- The codes of one counsellor for the admin, or one's own for a counsellor. Without phone numbers.
-- A counsellor sees the name only while the student is still theirs.
create or replace function public.counselor_codes(p_counselor uuid default null)
returns table(code text, batch text, tests text[], created_at timestamptz, activated_at timestamptz, person uuid, own boolean, mine boolean,
              first_name text, last_name text, done text[], last_done timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
declare who uuid := coalesce(p_counselor, auth.uid());
begin
  if auth.uid() is null or not (is_admin() or (who = auth.uid() and my_role() = 'counselor')) then raise exception 'not allowed'; end if;
  return query
    select x.code, q.batch, x.tests, x.created_at, x.activated_at, case when x.seen then x.assigned_to end, coalesce(x.assigned_to = who, false),
           coalesce(x.seen, false), case when x.seen then p.first_name end, case when x.seen then p.last_name end, ts.done, ts.last_done
      from (select pc.*, coalesce(pc.allowed_tests, case when pc.kind = 'qabilet' then array['qabilet'] else array['anketa', 'riasec', 'personality', 'types16', 'gardner'] end) as tests,
                   (is_admin() or pc.assigned_to = who
                    or exists (select 1 from profiles s where s.id = pc.assigned_to and s.counselor_id = who and s.counselor_confirmed)) as seen
              from promo_codes pc where pc.owner_id = who and pc.kind in ('tests', 'qabilet') and not pc.revoked) x
      left join qabilet_codes q on q.code = x.code
      left join profiles p on p.id = x.assigned_to
      left join lateral (select coalesce(array_agg(distinct s.test_key), '{}') as done, max(s.completed_at) as last_done from test_sessions s
                          where x.seen and s.user_id = x.assigned_to and s.status = 'completed' and s.test_key = any(x.tests)) ts on true
     order by x.created_at desc, q.batch, x.activated_at desc nulls last, x.code;
end $$;

-- As person_code_info() in 015, and whether the code comes from a counsellor and is for a student.
create or replace function public.code_info(p_code text)
returns table(state text, tests text[], counselor boolean, student boolean)
language sql stable security definer set search_path = public, extensions as $$
  select i.state, i.tests, coalesce(pc.owner_id is not null, false), coalesce(pc.owner_id is not null and 'anketa' = any(pc.allowed_tests), false)
    from person_code_info(p_code) i
    left join promo_codes pc on i.state <> 'none' and pc.code = clean_code(p_code);
$$;

-- As claim_qabilet_code() in 014. A counsellor's code ties the person to that counsellor;
-- with the questionnaire among its tests it is for a school student, otherwise for an adult.
create or replace function public.claim_person_code(p_code text, p_key uuid, p_first text, p_last text, p_lang text, p_phone text default null, p_school text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text := claim_qabilet_code(p_code, p_key, p_first, p_last, p_lang, p_phone); pc promo_codes;
begin
  select * into pc from promo_codes where code = c;
  if pc.owner_id is not null then
    update profiles set role = case when 'anketa' = any(pc.allowed_tests) then 'student'::user_role else role end,
           school = coalesce(nullif(left(trim(p_school), 120), ''), school), counselor_id = pc.owner_id, counselor_confirmed = true
     where id = pc.assigned_to and counselor_id is null;
  end if;
  return c;
end $$;

-- What the person who opens the link of a batch may know. 'mine' is true when the account signed in on this device came by this very link.
create or replace function public.batch_info(p_batch text)
returns table(tests text[], available boolean, counselor boolean, student boolean, mine boolean)
language sql stable security definer set search_path = public, extensions as $$
  select (select f.allowed_tests from qabilet_codes b join promo_codes f on f.code = b.code where b.batch = p_batch order by f.sign_in desc, f.code limit 1),
         bool_or(pc.assigned_to is null and pc.activated_at is null and not pc.revoked),
         bool_or(pc.owner_id is not null), bool_or(pc.owner_id is not null and 'anketa' = any(pc.allowed_tests)), coalesce(bool_or(pc.assigned_to = auth.uid()), false)
    from qabilet_codes q join promo_codes pc on pc.code = q.code where q.batch = p_batch having count(*) > 0;
$$;

-- Takes the next free code of the batch for the person. The same p_key always gets the same code.
create or replace function public.claim_batch(p_batch text, p_key uuid, p_first text, p_last text, p_lang text, p_phone text default null, p_school text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if p_key is null then raise exception 'FILL_REQUIRED'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_key::text, 0));  -- two requests of one device wait for each other
  select pc.code into c from qabilet_codes q join promo_codes pc on pc.code = q.code where q.batch = p_batch and pc.claim_key = p_key;
  if c is null then
    select pc.code into c from qabilet_codes q join promo_codes pc on pc.code = q.code
     where q.batch = p_batch and pc.assigned_to is null and pc.activated_at is null and not pc.revoked
     order by pc.code limit 1 for update of pc skip locked;
  end if;
  if c is null then raise exception 'BATCH_FULL'; end if;
  return claim_person_code(c, p_key, p_first, p_last, p_lang, p_phone, p_school);
end $$;

-- As in schema.sql. Answers sent by one device are added to those of another, so a page left open
-- somewhere else cannot wipe out what was answered later.
create or replace function public.save_test(p_session uuid, p_answers jsonb, p_progress int,
  p_finish boolean default false, p_result jsonb default null, p_xp int default 0)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update test_sessions
     set answers = case when p_finish then p_answers else coalesce(answers, '{}') || p_answers end,
         progress = case when p_finish then p_progress else greatest(progress, p_progress) end,
         status = case when p_finish then 'completed'::session_status else status end,
         result = case when p_finish then p_result else result end,
         xp_earned = case when p_finish then least(p_xp, 500) else xp_earned end,
         completed_at = case when p_finish then now() else completed_at end
   where id = p_session and user_id = auth.uid() and status = 'in_progress';
  if p_finish then
    insert into avatars(user_id, xp, coins) values (auth.uid(), least(p_xp,500), least(p_xp,500)/10)
    on conflict (user_id) do update set xp = avatars.xp + excluded.xp, coins = avatars.coins + excluded.coins;
  end if;
end $$;

-- As in 005. The code now belongs to an account that exists already, so it stops being a login:
-- deleting it must never delete that account. Taken from the end of the list, which is given out from the top.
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
   order by created_at, code desc limit 1 for update skip locked;
  if c is null then raise exception 'NO_CODES'; end if;
  update promo_codes set assigned_to = p_person, valid_days = p_days, allowed_tests = p_tests, sign_in = false,
         expanded_test_scope = (p_kind = 'tests' and p_tests is not null),
         activated_at = now(), expires_at = now() + make_interval(days => p_days)
   where code = c;
  return c;
end $$;

-- As in schema.sql. A code that is somebody's login cannot be taken back: the account behind it would stay.
create or replace function public.revoke_code(p_code text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update promo_codes set assigned_to = null, activated_at = null, expires_at = null
   where code = p_code and (owner_id = auth.uid() or is_admin()) and not (sign_in and assigned_to is not null)
     and (assigned_to is null or not exists (
          select 1 from test_sessions s where s.user_id = promo_codes.assigned_to
            and s.started_at >= promo_codes.activated_at));
end $$;

-- As in 015, without the counsellors' codes.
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
     where pc.kind = 'tests' and pc.owner_id is null
     order by pc.created_at desc, pc.code;
end $$;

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
     where pc.kind = 'qabilet' and pc.owner_id is null
     order by pc.created_at desc, pc.code;
end $$;

-- The codes given to counsellors before (BGT-..., QBL-...) opened only in an existing account. The unused ones get the new form.
do $$
declare old record; letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; raw text; bytes bytea;
begin
  for old in select code from promo_codes
              where owner_id in (select id from profiles where role = 'counselor') and kind in ('tests', 'qabilet') and assigned_to is null and not revoked and not sign_in for update loop
    loop
      raw := '';
      bytes := gen_random_bytes(8);
      for k in 0..7 loop raw := raw || substr(letters, 1 + get_byte(bytes, k) % 31, 1); end loop;
      raw := left(raw, 4) || '-' || right(raw, 4);
      exit when not exists (select 1 from promo_codes pc where pc.code = raw);
    end loop;
    update promo_codes set code = raw, sign_in = true, valid_days = coalesce(valid_days, 365), expanded_test_scope = (kind = 'tests'),
           allowed_tests = coalesce(allowed_tests, case when kind = 'qabilet' then array['qabilet'] else array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'enneagram'] end)
     where code = old.code;
    insert into qabilet_codes(code) values (raw);
  end loop;
end $$;

-- Codes made before this file: those made in the same moment for the same person are one batch.
with made as (select pc.owner_id, pc.created_at, q.note, encode(gen_random_bytes(6), 'hex') as batch
                from qabilet_codes q join promo_codes pc on pc.code = q.code where q.batch is null group by 1, 2, 3)
update qabilet_codes q set batch = made.batch from promo_codes pc, made
 where pc.code = q.code and q.batch is null and pc.owner_id is not distinct from made.owner_id and pc.created_at = made.created_at and q.note = made.note;

revoke execute on function public.admin_issue_counselor_codes(uuid, text[], int, int, uuid), public.counselor_codes(uuid),
  public.admin_add_codes(text, int), public.admin_close_batch(text), public.admin_codes(promo_kind) from public, anon;
grant execute on function public.admin_issue_counselor_codes(uuid, text[], int, int, uuid), public.counselor_codes(uuid),
  public.admin_add_codes(text, int), public.admin_close_batch(text), public.admin_codes(promo_kind) to authenticated;
revoke execute on function public.code_info(text), public.claim_person_code(text, uuid, text, text, text, text, text),
  public.batch_info(text), public.claim_batch(text, uuid, text, text, text, text, text) from public;
grant execute on function public.code_info(text), public.claim_person_code(text, uuid, text, text, text, text, text),
  public.batch_info(text), public.claim_batch(text, uuid, text, text, text, text, text) to anon, authenticated;
