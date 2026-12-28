-- 021: deleting a whole folder of codes (the admin only).

-- p_people false: the codes that nobody opened go, the link closes; the people stay with their codes, tests and results.
-- p_people true: the people go too, with their accounts and results. p_expected is the number of people the admin was shown;
-- if somebody has joined since, nothing is deleted.
create or replace function public.admin_delete_folder(p_batch text, p_people boolean, p_expected int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare people uuid[]; ids uuid[];
begin
  if not is_admin() then raise exception 'admin only'; end if;
  perform 1 from promo_codes pc join qabilet_codes q on q.code = pc.code where q.batch = p_batch for update of pc;  -- nobody can join while this runs
  if not found then raise exception 'NOT_FOUND'; end if;
  people := array(select pc.assigned_to from promo_codes pc join qabilet_codes q on q.code = pc.code where q.batch = p_batch and pc.assigned_to is not null);
  if cardinality(people) is distinct from p_expected then raise exception 'CHANGED'; end if;
  if p_people then
    ids := array(select pc.assigned_to from promo_codes pc join qabilet_codes q on q.code = pc.code where q.batch = p_batch and pc.assigned_to is not null and pc.sign_in);
    delete from promo_codes pc using qabilet_codes q where q.code = pc.code and q.batch = p_batch;
    delete from auth.users where id = any(ids) and email like '%@kod.bagyt.invalid';
  else
    delete from promo_codes pc using qabilet_codes q where q.code = pc.code and q.batch = p_batch and pc.assigned_to is null;
    update qabilet_codes set batch = null where batch = p_batch;
  end if;
end $$;

revoke execute on function public.admin_delete_folder(text, boolean, int) from public, anon;
grant execute on function public.admin_delete_folder(text, boolean, int) to authenticated;
