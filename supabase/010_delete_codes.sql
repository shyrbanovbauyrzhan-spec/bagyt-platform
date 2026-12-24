-- The admin can delete a promo code or a whole group link for good.
-- Run once in Supabase before the site release that has the delete buttons. Running it again is safe.
set search_path = public, extensions;

-- What would be lost, shown before anything is deleted.
create or replace function public.admin_delete_info(p_slug text default null, p_code text default null)
returns table(students bigint, results bigint, sign_in boolean)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not is_admin() then raise exception 'admin only'; end if;
  return query
    select count(distinct pc.assigned_to),
           (select count(*) from test_sessions ts where ts.status = 'completed' and ts.user_id in
              (select c.assigned_to from promo_codes c where (p_slug is not null and c.link = p_slug) or c.code = p_code)),
           coalesce(bool_or(pc.sign_in), false)
      from promo_codes pc where (p_slug is not null and pc.link = p_slug) or pc.code = p_code;
end $$;

-- Deletes one code. A student code is the student's whole account, so the account and its results go with it,
-- and the place on the link becomes free. An ordinary code only closes the tests: the account and results stay.
-- p_results is the number of results the admin was shown; if it has changed since, nothing is deleted.
create or replace function public.admin_delete_code(p_code text, p_results int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare pc promo_codes; n int;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  select * into pc from promo_codes where code = p_code for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if pc.sign_in then
    select count(*) into n from test_sessions where user_id = pc.assigned_to and status = 'completed';
    if n is distinct from p_results then raise exception 'CHANGED'; end if;
  end if;
  delete from promo_codes where code = p_code;
  if pc.sign_in then
    delete from auth.users where id = pc.assigned_to and email like '%@kod.bagyt.invalid';
    update code_links set used = greatest(used - 1, 0) where slug = pc.link;
  end if;
end $$;

-- Deletes a link. With p_students false the students keep their codes, tests and results.
create or replace function public.admin_delete_link(p_slug text, p_students boolean, p_expected int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare ids uuid[];
begin
  if not is_admin() then raise exception 'admin only'; end if;
  perform 1 from code_links where slug = p_slug for update;  -- nobody can join while this runs
  if not found then raise exception 'NOT_FOUND'; end if;
  if p_students then
    ids := array(select assigned_to from promo_codes where link = p_slug and sign_in and assigned_to is not null);
    if cardinality(ids) is distinct from p_expected then raise exception 'CHANGED'; end if;
    delete from promo_codes where link = p_slug;
    delete from auth.users where id = any(ids) and email like '%@kod.bagyt.invalid';
  end if;
  delete from code_links where slug = p_slug;
end $$;

-- Same search as in 007, but a link student who was also given an ordinary code stays in the link's list.
create or replace function public.admin_find_students(p_query text, p_slug text default null)
returns table(id uuid, first_name text, last_name text, grade int, school text, city text, live_ok boolean,
              code text, link_name text, tests text[], done text[], last_done timestamptz)
language plpgsql stable security definer set search_path = public, extensions as $$
declare words text[];
begin
  if not is_admin() then raise exception 'admin only'; end if;
  words := array(select replace(replace(replace(w, '\', '\\'), '%', '\%'), '_', '\_')
                   from regexp_split_to_table(trim(name_key(p_query)), '\s+') w where w <> '');
  if p_slug is null and length(array_to_string(words, '')) < 2 then return; end if;
  return query
    select p.id, p.first_name, p.last_name, p.grade, p.school, p.city, p.live_ok, pc.code, pc.link_name, pc.allowed_tests,
           array(select distinct s.test_key from test_sessions s where s.user_id = p.id and s.status = 'completed'),
           (select max(s.completed_at) from test_sessions s where s.user_id = p.id and s.status = 'completed')
      from profiles p
      left join lateral (select c.code, c.allowed_tests, c.link, l.name as link_name
                           from promo_codes c left join code_links l on l.slug = c.link
                          where c.assigned_to = p.id and c.kind = 'tests'
                          order by c.sign_in desc, c.created_at desc limit 1) pc on true
     where p.role in ('student', 'adult') and p.consent_at is not null
       and (p_slug is null or pc.link = p_slug)
       and (not exists (select 1 from unnest(words) w
                         where ' ' || name_key(p.first_name || ' ' || coalesce(p.last_name, '')) not like '% ' || w || '%')
            or replace(pc.code, '-', '') = upper(regexp_replace(p_query, '[^A-Za-z0-9]', '', 'g')))
     order by p.last_name, p.first_name, p.id
     limit case when p_slug is null then 30 end;
end $$;

-- Deletes the admin's own ordinary codes that nobody has used; codes held by counselors stay.
-- p_expected is the number the admin was shown; if it has changed since, nothing is deleted.
create or replace function public.admin_delete_unused_codes(p_expected int)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  if not is_admin() then raise exception 'admin only'; end if;
  delete from promo_codes where owner_id = auth.uid() and assigned_to is null and not sign_in and link is null;
  get diagnostics n = row_count;
  if n is distinct from p_expected then raise exception 'CHANGED'; end if;  -- undoes the delete
end $$;

revoke execute on function public.admin_delete_info(text, text), public.admin_delete_code(text, int),
  public.admin_delete_link(text, boolean, int), public.admin_delete_unused_codes(int) from public, anon;
grant execute on function public.admin_delete_info(text, text), public.admin_delete_code(text, int),
  public.admin_delete_link(text, boolean, int), public.admin_delete_unused_codes(int) to authenticated;
