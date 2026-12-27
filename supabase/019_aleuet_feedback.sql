-- ÄLEUET: a few questions after the test about the test itself, and the numbers for the admin.
-- The answers are kept apart from the test: the result is saved before the questions appear and never depends on them.
-- Run once in Supabase before the site release that has it, after 018. Running it again is safe.
set search_path = public, extensions;

create table if not exists test_feedback (
  session_id  uuid primary key references test_sessions(id) on delete cascade,
  answers     jsonb not null default '{}',   -- { question: option } or { question: [options] }
  note        text not null default '',
  created_at  timestamptz not null default now()
);
alter table test_feedback enable row level security;  -- read and changed only through the functions below
revoke all on test_feedback from anon, authenticated;

-- One's own finished test only. Sent again, it replaces the earlier answers, so a repeated request does no harm.
create or replace function public.save_feedback(p_session uuid, p_answers jsonb, p_note text default '')
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not exists (select 1 from test_sessions where id = p_session and user_id = auth.uid() and status = 'completed') then raise exception 'NOT_FOUND'; end if;
  if jsonb_typeof(coalesce(p_answers, '{}')) <> 'object' or length(p_answers::text) > 2000 then raise exception 'BAD_ANSWERS'; end if;
  insert into test_feedback(session_id, answers, note) values (p_session, coalesce(p_answers, '{}'), left(trim(coalesce(p_note, '')), 1000))
    on conflict (session_id) do update set answers = excluded.answers, note = excluded.note, created_at = now();
end $$;

-- Everybody who has opened the test, one row each: the finished test if there is one. Without the admin and without
-- trial codes, whose note begins with «СЫНАҚ».
create or replace function public.admin_test_stats(p_test text)
returns table(person uuid, first_name text, last_name text, finished boolean, progress int, started_at timestamptz, completed_at timestamptz,
              answers jsonb, note text, answered_at timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select * from (
      select distinct on (s.user_id) s.user_id, p.first_name, p.last_name, s.status = 'completed', s.progress::int, s.started_at, s.completed_at, f.answers, f.note, f.created_at
        from test_sessions s join profiles p on p.id = s.user_id left join test_feedback f on f.session_id = s.id
       where s.test_key = p_test and s.status <> 'reset' and p.role <> 'admin'
         and not exists (select 1 from promo_codes pc join qabilet_codes q on q.code = pc.code where pc.assigned_to = s.user_id and q.note ilike 'СЫНАҚ%')
       order by s.user_id, (s.status = 'completed') desc, s.completed_at desc nulls last, s.started_at desc) one
     order by one.started_at desc, one.user_id;
end $$;

revoke execute on function public.save_feedback(uuid, jsonb, text), public.admin_test_stats(text) from public, anon;
grant execute on function public.save_feedback(uuid, jsonb, text), public.admin_test_stats(text) to authenticated;
