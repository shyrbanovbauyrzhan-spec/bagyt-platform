-- =====================================================================
-- BAĞYT — Supabase schema (Postgres + Row Level Security)
-- Roles: admin (only one), editor (flag, granted by admin), counselor,
--        student (8–11 grade), adult.
-- Run once in Supabase → SQL Editor.
-- =====================================================================

-- Fresh start: removes the earlier prototype schema (it held no data).
drop schema if exists public cascade;
create schema public;
grant usage on schema public to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to postgres, anon, authenticated, service_role;

create extension if not exists pgcrypto with schema extensions;
set search_path = public, extensions;

-- ---------- Enums ----------------------------------------------------
do $$ begin
  create type user_role as enum ('admin','counselor','student','adult');
exception when duplicate_object then null; end $$;

do $$ begin
  create type promo_kind as enum ('tests','grant','qabilet');
exception when duplicate_object then null; end $$;

do $$ begin
  create type invite_kind as enum ('student','qabilet');
exception when duplicate_object then null; end $$;

do $$ begin
  create type session_status as enum ('in_progress','completed','reset');
exception when duplicate_object then null; end $$;

-- ---------- Profiles -------------------------------------------------
create table if not exists profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  role            user_role not null default 'student',
  is_editor       boolean   not null default false,
  first_name      text      not null default '',
  last_name       text,                       -- optional full surname
  last_initial    text      generated always as (upper(left(coalesce(last_name,''),1))) stored,
  birth_year      int       check (birth_year between 1940 and 2020),
  grade           int       check (grade between 8 and 11),
  school          text,
  city            text,
  nickname        text      unique,           -- counselors are found by nickname
  counselor_id    uuid      references profiles(id) on delete set null,
  counselor_confirmed boolean not null default false,
  class_group_id  uuid,
  consent_at      timestamptz,                -- personal-data consent
  lang            text      not null default 'kk' check (lang in ('kk','ru','en')),
  created_at      timestamptz not null default now()
);

create table if not exists class_groups (
  id            uuid primary key default gen_random_uuid(),
  counselor_id  uuid not null references profiles(id) on delete cascade,
  school        text,
  name          text not null,               -- e.g. "9 «Ә»"
  created_at    timestamptz not null default now()
);
alter table profiles drop constraint if exists profiles_class_group_fk;
alter table profiles add constraint profiles_class_group_fk
  foreign key (class_group_id) references class_groups(id) on delete set null;

-- ---------- Helper functions (security definer, bypass RLS) ----------
create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists(select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function is_editor() returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists(select 1 from profiles where id = auth.uid() and (role = 'admin' or is_editor));
$$;

create or replace function is_my_student(sid uuid) returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists(select 1 from profiles
                where id = sid and counselor_id = auth.uid() and counselor_confirmed);
$$;

create or replace function my_counselor_id() returns uuid
language sql stable security definer set search_path = public, extensions as $$
  select counselor_id from profiles where id = auth.uid();
$$;

create or replace function my_role() returns user_role
language sql stable security definer set search_path = public, extensions as $$
  select role from profiles where id = auth.uid();
$$;

create or replace function i_am_confirmed() returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select coalesce((select counselor_confirmed from profiles where id = auth.uid()), false);
$$;

create or replace function user_is_admin(uid uuid) returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists(select 1 from profiles where id = uid and role = 'admin');
$$;

-- New auth user → profile row. Only the first user ever becomes admin.
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  insert into profiles (id, role, first_name)
  values (new.id,
          case when not exists (select 1 from profiles where role = 'admin')
               then 'admin'::user_role else 'student'::user_role end,
          coalesce(new.raw_user_meta_data->>'given_name',
                   split_part(coalesce(new.raw_user_meta_data->>'full_name',''),' ',1), ''));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- Users may not change their own role / editor flag / confirmation.
create or replace function guard_profile_update() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  if is_admin() then return new; end if;
  if new.role is distinct from old.role and not (old.role in ('student','adult') and new.role in ('student','adult','counselor')) then
    raise exception 'role change not allowed';
  end if;
  if new.is_editor is distinct from old.is_editor then raise exception 'not allowed'; end if;
  if auth.uid() = old.id then
    -- a student changing counselor must be re-confirmed
    if new.counselor_id is distinct from old.counselor_id then new.counselor_confirmed := false; end if;
    if new.counselor_confirmed and not old.counselor_confirmed then raise exception 'not allowed'; end if;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard on profiles;
create trigger profiles_guard before update on profiles
  for each row execute function guard_profile_update();

-- ---------- Invites (counselor links) --------------------------------
create table if not exists invites (
  code          text primary key default encode(gen_random_bytes(6),'hex'),
  counselor_id  uuid not null references profiles(id) on delete cascade,
  kind          invite_kind not null default 'student',
  active        boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------- Promo codes ----------------------------------------------
-- Only admin creates codes. Admin hands batches to a counselor (owner).
-- Counselor assigns one to a person; activation starts the validity window.
create table if not exists promo_codes (
  code          text primary key,
  kind          promo_kind not null,
  owner_id      uuid references profiles(id) on delete set null,   -- counselor holding it
  assigned_to   uuid references profiles(id) on delete set null,   -- student / adult
  expanded_test_scope boolean not null default false,
  allowed_tests text[],                       -- null = all tests of that kind
  valid_days    int  check (valid_days in (7,14,30,60,90,180,365)),
  activated_at  timestamptz,
  expires_at    timestamptz,
  revoked       boolean not null default false,
  created_at    timestamptz not null default now()
);

create table if not exists promo_requests (
  id            uuid primary key default gen_random_uuid(),
  counselor_id  uuid not null references profiles(id) on delete cascade,
  kind          promo_kind not null,
  quantity      int not null check (quantity between 1 and 500),
  note          text,
  status        text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at    timestamptz not null default now(),
  decided_at    timestamptz
);

-- ---------- Tests ----------------------------------------------------
-- test_key: anketa, mbti16, gardner, klimov, riasec, enneagram,
--           motivation, values, work_prefs, qabilet
create table if not exists test_sessions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references profiles(id) on delete cascade,
  test_key      text not null,
  status        session_status not null default 'in_progress',
  answers       jsonb not null default '{}'::jsonb,
  progress      int   not null default 0,
  result        jsonb,
  xp_earned     int   not null default 0,
  lang          text,
  started_at    timestamptz not null default now(),
  completed_at  timestamptz
);
create unique index if not exists one_open_session
  on test_sessions(user_id, test_key) where status = 'in_progress';

-- ---------- Game layer -----------------------------------------------
create table if not exists avatars (
  user_id   uuid primary key references profiles(id) on delete cascade,
  species   text not null default 'snow_leopard',
  outfit    jsonb not null default '{}'::jsonb,
  skills    text[] not null default '{}',
  xp        int not null default 0,
  coins     int not null default 0
);

-- ---------- UNT scores (entered by counselor) ------------------------
create table if not exists unt_scores (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references profiles(id) on delete cascade,
  taken_on    date,
  subject_pair text,                          -- e.g. 'math-physics'
  scores      jsonb not null,                 -- {history:15, read:8, mathlit:7, p1:40, p2:38}
  total       int,
  entered_by  uuid references profiles(id),
  created_at  timestamptz not null default now()
);

-- ---------- Chat -----------------------------------------------------
create table if not exists messages (
  id          bigint generated always as identity primary key,
  sender_id   uuid not null references profiles(id) on delete cascade,
  receiver_id uuid not null references profiles(id) on delete cascade,
  body        text not null check (length(body) between 1 and 4000),
  read_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists messages_pair on messages(sender_id, receiver_id, created_at);

-- ---------- Counselor diary / planner --------------------------------
create table if not exists diary_entries (
  id            uuid primary key default gen_random_uuid(),
  counselor_id  uuid not null references profiles(id) on delete cascade,
  student_id    uuid references profiles(id) on delete cascade,
  class_group_id uuid references class_groups(id) on delete cascade,
  kind          text not null default 'plan' check (kind in ('plan','report','note')),
  title         text not null,
  body          text,
  due_on        date,
  done          boolean not null default false,
  created_at    timestamptz not null default now()
);

-- ---------- Content (specialties, universities, grants) --------------
create table if not exists content_items (
  id          uuid primary key default gen_random_uuid(),
  type        text not null check (type in ('specialty','university','program_group','grant_stat','page')),
  slug        text not null,
  data        jsonb not null,                 -- {kk:{...}, ru:{...}, en:{...}, ...}
  published   boolean not null default true,
  updated_by  uuid references profiles(id),
  updated_at  timestamptz not null default now(),
  unique(type, slug)
);
create table if not exists content_revisions (
  id          bigint generated always as identity primary key,
  item_id     uuid not null references content_items(id) on delete cascade,
  data        jsonb not null,
  edited_by   uuid references profiles(id),
  created_at  timestamptz not null default now()
);
create or replace function keep_revision() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  insert into content_revisions(item_id, data, edited_by) values (old.id, old.data, old.updated_by);
  new.updated_at := now(); new.updated_by := auth.uid();
  return new;
end $$;
drop trigger if exists content_rev on content_items;
create trigger content_rev before update on content_items
  for each row execute function keep_revision();

-- =====================================================================
-- RPC functions (business rules live here, not in the browser)
-- =====================================================================

-- Student/adult registration details + consent
create or replace function complete_profile(p_first text, p_last text, p_birth_year int,
  p_grade int, p_school text, p_city text, p_lang text, p_invite text default null)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare inv invites; r user_role;
begin
  r := case when p_grade is null or extract(year from now())::int - p_birth_year >= 19
            then 'adult' else 'student' end;
  update profiles set first_name = p_first, last_name = nullif(p_last,''), birth_year = p_birth_year,
         grade = p_grade, school = p_school, city = p_city, lang = coalesce(p_lang,'kk'),
         consent_at = now(),
         role = case when role in ('admin','counselor') then role else r end
   where id = auth.uid();
  if p_invite is not null then perform join_by_invite(p_invite); end if;
end $$;

create or replace function become_counselor(p_nickname text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update profiles set role = 'counselor', nickname = lower(p_nickname)
   where id = auth.uid() and role in ('student','adult') and coalesce(grade,0) = 0;
end $$;

-- Attach current user to the counselor behind an invite link
create or replace function join_by_invite(p_code text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare inv invites;
begin
  select * into inv from invites where code = p_code and active;
  if not found then raise exception 'invite not found'; end if;
  update profiles set counselor_id = inv.counselor_id, counselor_confirmed = false
   where id = auth.uid() and role in ('student','adult');
  return inv.counselor_id;
end $$;

-- Student chooses counselor by nickname
create or replace function choose_counselor(p_nickname text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare cid uuid;
begin
  select id into cid from profiles where nickname = lower(p_nickname) and role in ('counselor','admin');
  if cid is null then raise exception 'counselor not found'; end if;
  update profiles set counselor_id = cid, counselor_confirmed = false where id = auth.uid();
  return cid;
end $$;

create or replace function confirm_student(p_student uuid, p_ok boolean)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_ok then
    update profiles set counselor_confirmed = true
     where id = p_student and (counselor_id = auth.uid() or is_admin());
  else
    update profiles set counselor_id = null, counselor_confirmed = false
     where id = p_student and (counselor_id = auth.uid() or is_admin());
  end if;
end $$;

-- Admin moves a student to another counselor (school change)
create or replace function admin_move_student(p_student uuid, p_counselor uuid)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  update profiles set counselor_id = p_counselor, counselor_confirmed = true, class_group_id = null
   where id = p_student;
end $$;

-- Admin issues N codes of a kind to a counselor
create or replace function admin_issue_codes(p_counselor uuid, p_kind promo_kind, p_qty int, p_request uuid default null)
returns setof text language plpgsql security definer set search_path = public, extensions as $$
declare i int; c text; prefix text;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  prefix := case p_kind when 'tests' then 'BGT' when 'grant' then 'GRT' else 'QBL' end;
  for i in 1..p_qty loop
    c := prefix || '-' || upper(encode(gen_random_bytes(4),'hex'));
    insert into promo_codes(code, kind, owner_id) values (c, p_kind, p_counselor);
    return next c;
  end loop;
  if p_request is not null then
    update promo_requests set status = 'approved', decided_at = now() where id = p_request;
  end if;
end $$;

-- Counselor grants access to a person: takes one free code automatically
create or replace function grant_access(p_person uuid, p_kind promo_kind, p_days int, p_tests text[] default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if not (is_my_student(p_person) or is_admin()) then raise exception 'not your student'; end if;
  if p_kind = 'tests' and p_tests is not null and not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype']::text[]) then
    raise exception 'INVALID_TEST_SCOPE';
  end if;
  select code into c from promo_codes
   where owner_id = auth.uid() and kind = p_kind and assigned_to is null and not revoked
   order by created_at limit 1 for update skip locked;
  if c is null then raise exception 'NO_CODES'; end if;
  update promo_codes set assigned_to = p_person, valid_days = p_days, allowed_tests = p_tests,
         expanded_test_scope = (p_kind = 'tests' and p_tests is not null),
         activated_at = now(), expires_at = now() + make_interval(days => p_days)
   where code = c;
  return c;
end $$;

-- Person redeems a code a counselor sent them separately (consultation)
create or replace function redeem_code(p_code text)
returns promo_kind language plpgsql security definer set search_path = public, extensions as $$
declare pc promo_codes;
begin
  select * into pc from promo_codes where code = upper(p_code) and not revoked for update;
  if not found then raise exception 'CODE_INVALID'; end if;
  if pc.assigned_to is not null and pc.assigned_to <> auth.uid() then raise exception 'CODE_USED'; end if;
  update promo_codes set assigned_to = auth.uid(),
         activated_at = coalesce(activated_at, now()),
         expires_at = coalesce(expires_at, now() + make_interval(days => coalesce(valid_days,30)))
   where code = pc.code;
  return pc.kind;
end $$;

-- Counselor takes back a code not yet used
create or replace function revoke_code(p_code text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update promo_codes set assigned_to = null, activated_at = null, expires_at = null
   where code = p_code and (owner_id = auth.uid() or is_admin())
     and (assigned_to is null or not exists (
          select 1 from test_sessions s where s.user_id = promo_codes.assigned_to
            and s.started_at >= promo_codes.activated_at));
end $$;

-- Does the current user have live access to a test / grant analytics?
create or replace function has_access(p_kind promo_kind, p_test text default null)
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

-- Start a test: anketa first, access checked, completed tests are locked
create or replace function start_test(p_test text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; kind promo_kind;
begin
  kind := case when p_test = 'qabilet' then 'qabilet' else 'tests' end;
  if p_test <> 'anketa' and not exists(select 1 from test_sessions
       where user_id = auth.uid() and test_key = 'anketa' and status = 'completed')
     and (select role from profiles where id = auth.uid()) = 'student' then
    raise exception 'ANKETA_FIRST';
  end if;
  if p_test <> 'anketa' and not (has_access(kind, p_test) or (kind='qabilet' and has_access('tests', p_test))) then
    raise exception 'NO_ACCESS';
  end if;
  if exists(select 1 from test_sessions s join promo_codes pc on pc.assigned_to = s.user_id
             where s.user_id = auth.uid() and s.test_key = p_test and s.status = 'completed'
               and s.completed_at >= pc.activated_at and pc.expires_at > now()) then
    raise exception 'ALREADY_COMPLETED';
  end if;
  select id into sid from test_sessions where user_id = auth.uid() and test_key = p_test and status = 'in_progress';
  if sid is null then
    insert into test_sessions(user_id, test_key, lang)
    values (auth.uid(), p_test, (select lang from profiles where id = auth.uid())) returning id into sid;
  end if;
  return sid;
end $$;

-- Save progress / finish (result is computed in the browser and stored)
create or replace function save_test(p_session uuid, p_answers jsonb, p_progress int,
  p_finish boolean default false, p_result jsonb default null, p_xp int default 0)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update test_sessions
     set answers = p_answers, progress = p_progress,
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

-- Counselor lets a student restart a test that was NOT finished
create or replace function allow_restart(p_session uuid)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update test_sessions set status = 'reset'
   where id = p_session and status = 'in_progress'
     and (is_my_student(user_id) or is_admin());
end $$;

-- Admin: grant / remove editor rights
create or replace function admin_set_editor(p_user uuid, p_on boolean)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  update profiles set is_editor = p_on where id = p_user;
end $$;

-- Admin: restore an earlier content revision
create or replace function restore_revision(p_revision bigint)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare rv content_revisions;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  select * into rv from content_revisions where id = p_revision;
  update content_items set data = rv.data where id = rv.item_id;
end $$;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table profiles        enable row level security;
alter table class_groups    enable row level security;
alter table invites         enable row level security;
alter table promo_codes     enable row level security;
alter table promo_requests  enable row level security;
alter table test_sessions   enable row level security;
alter table avatars         enable row level security;
alter table unt_scores      enable row level security;
alter table messages        enable row level security;
alter table diary_entries   enable row level security;
alter table content_items   enable row level security;
alter table content_revisions enable row level security;

-- profiles
drop policy if exists p_profiles_read on profiles;
create policy p_profiles_read on profiles for select using (
  id = auth.uid() or is_admin() or counselor_id = auth.uid()
  or id = my_counselor_id()
  or (role = 'admin' and my_role() = 'counselor'));
drop policy if exists p_profiles_update on profiles;
create policy p_profiles_update on profiles for update using (
  id = auth.uid() or is_admin() or is_my_student(id));

-- class groups
drop policy if exists p_groups on class_groups;
create policy p_groups on class_groups for all using (counselor_id = auth.uid() or is_admin())
  with check (counselor_id = auth.uid() or is_admin());

-- invites
drop policy if exists p_invites on invites;
create policy p_invites on invites for all using (counselor_id = auth.uid() or is_admin())
  with check (counselor_id = auth.uid() or is_admin());

-- promo codes: owner counselor, holder, admin can read; writes only via RPC
drop policy if exists p_promo_read on promo_codes;
create policy p_promo_read on promo_codes for select using (
  owner_id = auth.uid() or assigned_to = auth.uid() or is_admin());

drop policy if exists p_req on promo_requests;
create policy p_req on promo_requests for select using (counselor_id = auth.uid() or is_admin());
drop policy if exists p_req_ins on promo_requests;
create policy p_req_ins on promo_requests for insert with check (counselor_id = auth.uid());
drop policy if exists p_req_upd on promo_requests;
create policy p_req_upd on promo_requests for update using (is_admin());

-- test sessions: owner, their confirmed counselor, admin (writes via RPC)
drop policy if exists p_sessions_read on test_sessions;
create policy p_sessions_read on test_sessions for select using (
  user_id = auth.uid() or is_my_student(user_id) or is_admin());

-- avatars: own + classmates of same counselor can see (for class games)
drop policy if exists p_avatar_read on avatars;
create policy p_avatar_read on avatars for select using (true);
drop policy if exists p_avatar_upd on avatars;
create policy p_avatar_upd on avatars for update using (user_id = auth.uid());
drop policy if exists p_avatar_ins on avatars;
create policy p_avatar_ins on avatars for insert with check (user_id = auth.uid());

-- UNT scores
drop policy if exists p_unt on unt_scores;
create policy p_unt on unt_scores for select using (
  student_id = auth.uid() or is_my_student(student_id) or is_admin());
drop policy if exists p_unt_w on unt_scores;
create policy p_unt_w on unt_scores for insert with check (is_my_student(student_id) or is_admin());
drop policy if exists p_unt_u on unt_scores;
create policy p_unt_u on unt_scores for update using (is_my_student(student_id) or is_admin());

-- messages: only counselor<->confirmed student, counselor<->admin
drop policy if exists p_msg_read on messages;
create policy p_msg_read on messages for select using (
  sender_id = auth.uid() or receiver_id = auth.uid() or is_admin());
drop policy if exists p_msg_send on messages;
create policy p_msg_send on messages for insert with check (
  sender_id = auth.uid() and (
    is_admin()
    or is_my_student(receiver_id)
    or (receiver_id = my_counselor_id() and i_am_confirmed())
    or (my_role() = 'counselor' and user_is_admin(receiver_id))));
drop policy if exists p_msg_mark on messages;
create policy p_msg_mark on messages for update using (receiver_id = auth.uid());

-- diary
drop policy if exists p_diary on diary_entries;
create policy p_diary on diary_entries for all using (counselor_id = auth.uid() or is_admin())
  with check (counselor_id = auth.uid());

-- content: everyone reads published; editors write
drop policy if exists p_content_read on content_items;
create policy p_content_read on content_items for select using (published or is_editor());
drop policy if exists p_content_write on content_items;
create policy p_content_write on content_items for all using (is_editor()) with check (is_editor());
drop policy if exists p_rev_read on content_revisions;
create policy p_rev_read on content_revisions for select using (is_admin());

-- Grant-analytics data is premium: separate table readable only with access
create table if not exists grant_data (
  id          bigint generated always as identity primary key,
  year        int not null,
  program     text not null,             -- B057
  university  text not null,             -- university code
  quota       text not null,             -- gen, rural, ped, tech, med, serpin, ...
  grants      int,
  min_score   int,
  max_score   int,
  paid_min_score int,
  tuition_kzt int,
  updated_at  timestamptz not null default now()
);
alter table grant_data enable row level security;
drop policy if exists p_grant_read on grant_data;
create policy p_grant_read on grant_data for select using (has_access('grant') or is_editor());
drop policy if exists p_grant_write on grant_data;
create policy p_grant_write on grant_data for all using (is_editor()) with check (is_editor());
