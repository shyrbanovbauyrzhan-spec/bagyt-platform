-- Full date of birth instead of year only
alter table profiles add column if not exists birth_date date;
drop function if exists complete_profile(text,text,int,int,text,text,text,text);
create or replace function complete_profile(p_first text, p_last text, p_birth_date date,
  p_grade int, p_school text, p_city text, p_lang text, p_invite text default null)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare r user_role; age int;
begin
  age := date_part('year', age(current_date, p_birth_date))::int;
  r := case when p_grade is null or age >= 18 then 'adult' else 'student' end;
  update profiles set first_name = p_first, last_name = nullif(p_last,''),
         birth_date = p_birth_date, birth_year = extract(year from p_birth_date)::int,
         grade = p_grade, school = p_school, city = p_city, lang = coalesce(p_lang,'kk'),
         consent_at = now(),
         role = case when role in ('admin','counselor') then role else r end
   where id = auth.uid();
  if p_invite is not null then perform join_by_invite(p_invite); end if;
end $$;
