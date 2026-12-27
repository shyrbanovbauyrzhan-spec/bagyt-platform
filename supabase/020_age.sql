-- ÄLEUET: a person writes their age beside the name, and it decides which version of the test they get
-- (public/js/audience.js holds the border). Whoever joined before has no age and keeps the version they had.
-- Run once in Supabase before the site release that has it, after 019. Running it again is safe.
set search_path = public, extensions;

alter table profiles add column if not exists age int check (age between 5 and 110);  -- as told when joining, not kept up to date

-- claim_batch() or claim_person_code() of 016, and the age in the same step. A function of its own, so that pages opened
-- before the release go on working. A repeated request with the same key succeeds again and changes nothing.
create or replace function public.join_with_age(p_batch text, p_code text, p_key uuid, p_first text, p_last text, p_age int, p_lang text,
  p_phone text default null, p_school text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if p_age is null or p_age not between 5 and 110 then raise exception 'FILL_REQUIRED'; end if;
  c := case when p_batch is not null then claim_batch(p_batch, p_key, p_first, p_last, p_lang, p_phone, p_school)
            else claim_person_code(p_code, p_key, p_first, p_last, p_lang, p_phone, p_school) end;
  update profiles set age = p_age from promo_codes pc where pc.code = c and pc.claim_key = p_key and profiles.id = pc.assigned_to and profiles.age is null;
  return c;
end $$;

revoke execute on function public.join_with_age(text, text, uuid, text, text, int, text, text, text) from public;
grant execute on function public.join_with_age(text, text, uuid, text, text, int, text, text, text) to anon, authenticated;
