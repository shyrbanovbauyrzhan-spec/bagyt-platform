-- Tasks a counsellor (or the admin) gives to a student. They are the last stops on the student's road.
-- open: given; sent: the student wrote an answer; done: the counsellor accepted it.
create table if not exists tasks (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references profiles(id) on delete cascade,
  made_by     uuid references profiles(id) on delete set null,
  title       text not null check (length(title) between 1 and 120),
  body        text not null default '' check (length(body) <= 1500),
  due_on      date,
  status      text not null default 'open' check (status in ('open', 'sent', 'done')),
  answer      text check (length(answer) <= 3000),
  note        text check (length(note) <= 1000),
  created_at  timestamptz not null default now(),
  answered_at timestamptz,
  done_at     timestamptz
);
create index if not exists tasks_student on tasks(student_id, created_at);
create index if not exists tasks_waiting on tasks(made_by, status, answered_at);

alter table tasks enable row level security;
-- Reading only; every change goes through the functions below.
drop policy if exists p_tasks_read on tasks;
create policy p_tasks_read on tasks for select using (
  student_id = (select auth.uid()) or made_by = (select auth.uid()) and (select my_role()) in ('counselor', 'admin')
  or (select is_admin()) or is_my_student(student_id));
revoke insert, update, delete on tasks from anon, authenticated;
grant select on tasks to authenticated;

-- One task for one student, a class or everyone who came by a link (up to 2000 at a time).
create or replace function public.give_task(p_students uuid[], p_title text, p_body text, p_due date default null)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  if coalesce(array_length(p_students, 1), 0) not between 1 and 2000 then raise exception 'NO_STUDENTS'; end if;
  if coalesce(trim(p_title), '') = '' then raise exception 'FILL_REQUIRED'; end if;
  insert into tasks(student_id, made_by, title, body, due_on)
  select p.id, auth.uid(), left(trim(p_title), 120), left(trim(coalesce(p_body, '')), 1500), p_due
    from profiles p
   where p.id = any(p_students) and p.role in ('student', 'adult')
     and (is_admin() or (my_role() = 'counselor' and p.counselor_id = auth.uid() and p.counselor_confirmed));
  get diagnostics n = row_count;
  if n = 0 then raise exception 'not allowed'; end if;
  return n;
end $$;

-- The student sends an answer, and may change it until the counsellor accepts it.
create or replace function public.answer_task(p_task uuid, p_answer text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if coalesce(trim(p_answer), '') = '' then raise exception 'FILL_REQUIRED'; end if;
  update tasks set answer = left(trim(p_answer), 3000), status = 'sent', answered_at = now()
   where id = p_task and student_id = auth.uid() and status <> 'done';
  if not found then raise exception 'not allowed'; end if;
end $$;

-- The counsellor accepts the answer or sends it back with a note.
create or replace function public.review_task(p_task uuid, p_ok boolean, p_note text default null)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  update tasks set status = case when p_ok then 'done' else 'open' end,
         done_at = case when p_ok then now() end, note = left(trim(p_note), 1000)
   where id = p_task and status = 'sent' and (is_admin() or (my_role() = 'counselor' and is_my_student(student_id)));
  if not found then raise exception 'not allowed'; end if;
end $$;

create or replace function public.remove_task(p_task uuid)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from tasks where id = p_task and status <> 'done'
    and (is_admin() or (my_role() = 'counselor' and is_my_student(student_id)));
  if not found then raise exception 'not allowed'; end if;
end $$;

revoke execute on function public.give_task(uuid[], text, text, date), public.answer_task(uuid, text),
  public.review_task(uuid, boolean, text), public.remove_task(uuid) from public, anon;
grant execute on function public.give_task(uuid[], text, text, date), public.answer_task(uuid, text),
  public.review_task(uuid, boolean, text), public.remove_task(uuid) to authenticated;
