begin;

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000001', 'admin@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000002', 'counselor@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000003', 'student@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000004', 'outside@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000005', 'other@bagyt.example', now());

insert into public.profiles (id, role, display_name) values
  ('00000000-0000-4000-8000-000000000001', 'admin', 'Test admin'),
  ('00000000-0000-4000-8000-000000000003', 'student', 'Test student'),
  ('00000000-0000-4000-8000-000000000004', 'student', 'Outside student'),
  ('00000000-0000-4000-8000-000000000005', 'counselor', 'Other counselor');

set local role authenticated;
do $$
declare
  row record;
  codes text[];
  ids uuid[];
begin
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000001', true);
  if public.bagyt_platform_profile()->>'role' is distinct from 'admin' then
    raise exception 'Admin should see their profile';
  end if;
  if not public.bagyt_platform_assign_school('Test School', 'counselor@bagyt.example', 'Test Counselor') then
    raise exception 'Admin should be able to assign a confirmed counselor';
  end if;
  select * into strict row from public.bagyt_platform_recipients() where school = 'Test School';
  select array_agg(code) into codes from public.bagyt_platform_issue(row.counselor_id, row.school_id, 'qabilet', 2);
  if cardinality(codes) <> 2 or codes[1] = codes[2] then raise exception 'Expected two unique codes'; end if;
  select array_agg(id order by id) into ids from public.bagyt_platform_codes() where school = 'Test School';
  if cardinality(ids) <> 2 then raise exception 'Expected two listed codes'; end if;
  if exists (select 1 from public.bagyt_platform_codes()
      where school = 'Test School' and to_char(expires_at at time zone 'Asia/Almaty', 'MM-DD HH24:MI') <> '06-01 00:00') then
    raise exception 'Codes must expire after May 31 in Kazakhstan';
  end if;
  perform set_config('bagyt_test.school', row.school_id::text, true);
  perform set_config('bagyt_test.counselor', row.counselor_id::text, true);
  perform set_config('bagyt_test.code', codes[1], true);
  perform set_config('bagyt_test.code_2', codes[2], true);
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000005', true);
  if exists (select 1 from public.bagyt_platform_codes() where school = 'Test School') then
    raise exception 'Unrelated counselor must not see codes';
  end if;
  if public.bagyt_platform_revoke(ids[1]) then raise exception 'Counselor must not revoke codes'; end if;
  begin
    perform public.bagyt_platform_issue(row.counselor_id, row.school_id, 'qabilet', 1);
    raise exception 'Counselor must not issue codes';
  exception when insufficient_privilege then
    null;
  end;
end;
$$;

reset role;
insert into public.memberships (student_id, counselor_id, school_id)
values ('00000000-0000-4000-8000-000000000003', current_setting('bagyt_test.counselor')::uuid, current_setting('bagyt_test.school')::uuid);

set local role authenticated;
do $$
declare
  access_code text := current_setting('bagyt_test.code');
  revoked_code text := current_setting('bagyt_test.code_2');
  revoked_id uuid;
begin
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000003', true);
  if public.bagyt_platform_redeem_standalone(access_code) is not null then
    raise exception 'School codes cannot be redeemed on the standalone route';
  end if;
  if public.bagyt_platform_redeem(access_code) is distinct from 'qabilet'
    or public.bagyt_platform_redeem(lower(access_code)) is distinct from 'qabilet' then
    raise exception 'Linked student should redeem the same code idempotently';
  end if;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000004', true);
  if public.bagyt_platform_redeem(access_code) is not null or public.bagyt_platform_redeem(revoked_code) is not null then
    raise exception 'Unlinked user must not redeem any school codes';
  end if;
  begin
    update public.profiles set role = 'admin' where id = '00000000-0000-4000-8000-000000000004';
    raise exception 'User must not assign themselves administrator role';
  exception when insufficient_privilege then
    null;
  end;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000002', true);
  if (select count(*) from public.bagyt_platform_codes() where school = 'Test School') <> 2 then
    raise exception 'Assigned counselor should see both codes';
  end if;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000001', true);
  select id into strict revoked_id from public.bagyt_platform_codes() where school = 'Test School' and status = 'available';
  if not public.bagyt_platform_revoke(revoked_id) then raise exception 'Admin should revoke the code'; end if;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000003', true);
  if public.bagyt_platform_redeem(revoked_code) is not null then
    raise exception 'Revoked code must be rejected';
  end if;
end;
$$;

reset role;
set local role anon;
do $$
begin
  begin
    perform public.bagyt_platform_codes();
    raise exception 'Anonymous requests must be refused';
  exception when insufficient_privilege then
    null;
  end;
end;
$$;
rollback;
