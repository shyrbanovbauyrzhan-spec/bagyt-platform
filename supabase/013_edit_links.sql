-- The admin can change a group link after it was sent: its name, its tests and the number of places.
-- Run once in Supabase before the site release that has the settings form. Running it again is safe.
set search_path = public, extensions;

-- The tests change for those who have already joined as well. Answers and results are not touched: a test that was
-- begun can still be saved, a finished one stays in the student's report, and adding the test again reopens it.
create or replace function public.admin_edit_link(p_slug text, p_name text, p_tests text[], p_max int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare l code_links;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  if coalesce(trim(p_name), '') = '' then raise exception 'NAME'; end if;
  if coalesce(cardinality(p_tests), 0) < 2 or not (p_tests <@ array['anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype']::text[])
     or not 'anketa' = any(p_tests) then raise exception 'INVALID_TEST_SCOPE'; end if;
  select * into l from code_links where slug = p_slug for update;  -- nobody can join while this runs
  if not found then raise exception 'NOT_FOUND'; end if;
  if p_max is null or p_max < greatest(l.used, 1) or p_max > 20000 then raise exception 'BAD_COUNT'; end if;
  update code_links set name = left(trim(p_name), 80), tests = p_tests, max_codes = p_max where slug = p_slug;
  if l.tests is distinct from p_tests then
    update promo_codes set allowed_tests = p_tests where link = p_slug and sign_in;
  end if;
end $$;

revoke execute on function public.admin_edit_link(text, text, text[], int) from public, anon;
grant execute on function public.admin_edit_link(text, text, text[], int) to authenticated;
