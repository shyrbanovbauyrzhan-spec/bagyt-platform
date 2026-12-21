-- Existing codes stay within the core tests. Newly issued codes can explicitly include additional tests.
alter table public.promo_codes add column if not exists expanded_test_scope boolean not null default false;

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
   order by created_at limit 1 for update skip locked;
  if c is null then raise exception 'NO_CODES'; end if;
  update promo_codes set assigned_to = p_person, valid_days = p_days, allowed_tests = p_tests,
         expanded_test_scope = (p_kind = 'tests' and p_tests is not null),
         activated_at = now(), expires_at = now() + make_interval(days => p_days)
   where code = c;
  return c;
end $$;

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
               p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner')
               or (expanded_test_scope and p_test = any(allowed_tests) and p_test in ('anketa', 'riasec', 'personality', 'types16', 'gardner', 'klimov', 'egogram', 'enneagram', 'motivation', 'values', 'work_prefs', 'abilities', 'psychotype'))
             ))
             or (p_kind = 'qabilet' and p_test = 'qabilet')
           )
         )
       )
  );
$$;
