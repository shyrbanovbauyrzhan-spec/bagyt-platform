-- The profession a student is choosing: second and third stage of the road map.
-- code: the chosen group (B001, BM086); liked: groups to compare; steps: { "B001": { "talk": "what I learned" } }.
-- Run once in Supabase before the site release that has the three-stage road. Running it again is safe.
create table if not exists student_goals (
  student_id uuid primary key references profiles(id) on delete cascade,
  code       text check (code ~ '^BM?[0-9]{3}$'),
  liked      text[] not null default '{}' check (cardinality(liked) <= 6),
  steps      jsonb not null default '{}' check (jsonb_typeof(steps) = 'object' and length(steps::text) <= 20000),
  updated_at timestamptz not null default now()
);
alter table student_goals enable row level security;

drop policy if exists p_goals_read on student_goals;
create policy p_goals_read on student_goals for select using (
  student_id = (select auth.uid()) or (select is_admin()) or is_my_student(student_id));
drop policy if exists p_goals_add on student_goals;
create policy p_goals_add on student_goals for insert with check (student_id = (select auth.uid()));
drop policy if exists p_goals_change on student_goals;
create policy p_goals_change on student_goals for update
  using (student_id = (select auth.uid())) with check (student_id = (select auth.uid()));
revoke all on student_goals from anon, authenticated;
grant select, insert, update on student_goals to authenticated;
