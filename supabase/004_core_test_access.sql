-- Test promo codes are limited to the five core tests.
-- Explicit test lists can narrow that set. QABILET and grant codes remain separate.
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
             (p_kind = 'tests' and p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner'))
             or (p_kind = 'qabilet' and p_test = 'qabilet')
           )
         )
       )
  );
$$;
