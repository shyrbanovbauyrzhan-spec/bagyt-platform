-- A student's phone number. It is kept apart from the profile, because counselors can read their students' profiles
-- and only the admin may see the numbers.
-- Run once in Supabase before release 72 of the site. It only adds things; running it again is safe.
set search_path = public, extensions;

create table if not exists student_contacts (
  user_id     uuid primary key references profiles(id) on delete cascade,
  phone       text not null check (length(phone) between 5 and 20),
  created_at  timestamptz not null default now()
);
alter table student_contacts enable row level security;
revoke all on student_contacts from anon, authenticated;
grant select on student_contacts to authenticated;
drop policy if exists p_contacts_admin on student_contacts;
create policy p_contacts_admin on student_contacts for select using (is_admin());

-- Joining by a group link, with an optional phone number. The code itself is made by claim_code() from 007.
create or replace function public.join_link(p_slug text, p_key uuid, p_first text, p_last text, p_school text,
  p_gender text, p_live boolean, p_lang text, p_phone text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text; tel text := left(regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g'), 20);
begin
  c := claim_code(p_slug, p_key, p_first, p_last, p_school, p_gender, p_live, p_lang);
  if length(tel) >= 5 then
    insert into student_contacts(user_id, phone)
    select pc.assigned_to, tel from promo_codes pc where pc.code = c and pc.claim_key = p_key and pc.assigned_to is not null
    on conflict (user_id) do update set phone = excluded.phone;
  end if;
  return c;
end $$;
revoke execute on function public.join_link(text, uuid, text, text, text, text, boolean, text, text) from public;
grant execute on function public.join_link(text, uuid, text, text, text, text, boolean, text, text) to anon, authenticated;
