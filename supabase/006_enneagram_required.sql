-- The Enneagram is now one of the five required tests: every test code without its own list of tests opens it.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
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
               or (expanded_test_scope and p_test = any(allowed_tests) and p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype'))
             ))
             or (p_kind = 'qabilet' and p_test = 'qabilet')
           )
         )
       )
  );
$$;
