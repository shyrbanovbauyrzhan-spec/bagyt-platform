begin;

insert into auth.users (id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000091','classroom-learner@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000092','classroom-counselor@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000093','classroom-other@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000094','classroom-admin@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000095','classroom-adult@bagyt.example',now());

insert into public.profiles (id,role,display_name) values
  ('00000000-0000-4000-8000-000000000091','student','Classroom learner'),
  ('00000000-0000-4000-8000-000000000092','counselor','Classroom counselor'),
  ('00000000-0000-4000-8000-000000000093','counselor','Other counselor'),
  ('00000000-0000-4000-8000-000000000094','admin','Classroom admin'),
  ('00000000-0000-4000-8000-000000000095','adult','Classroom adult');

insert into public.schools (id,name) values ('00000000-0000-4000-8000-000000000097','Classroom QA School');
insert into public.school_counselors (school_id,counselor_id) values
  ('00000000-0000-4000-8000-000000000097','00000000-0000-4000-8000-000000000092'),
  ('00000000-0000-4000-8000-000000000097','00000000-0000-4000-8000-000000000093');

set local role authenticated;
do $$
declare
  learner constant uuid := '00000000-0000-4000-8000-000000000091';
  counselor constant uuid := '00000000-0000-4000-8000-000000000092';
  outsider constant uuid := '00000000-0000-4000-8000-000000000093';
  admin constant uuid := '00000000-0000-4000-8000-000000000094';
  adult constant uuid := '00000000-0000-4000-8000-000000000095';
  school constant uuid := '00000000-0000-4000-8000-000000000097';
  invite text;
  request_id uuid;
begin
  perform set_config('request.jwt.claim.sub',counselor::text,true);
  invite := public.bagyt_platform_create_classroom_link(school,'9A');
  if not public.bagyt_platform_request_test_codes(school,3)
    or not public.bagyt_platform_request_test_codes(school,2)
    or jsonb_array_length(public.bagyt_platform_access_panel()->'requests') <> 1 then
    raise exception 'Updating a request must leave one open request';
  end if;
  request_id := (public.bagyt_platform_access_panel()->'requests'->0->>'id')::uuid;
  begin
    perform public.bagyt_platform_fulfill_test_codes(request_id);
    raise exception 'Counselors cannot issue codes';
  exception when insufficient_privilege then null;
  end;

  perform set_config('request.jwt.claim.sub',adult::text,true);
  if public.bagyt_platform_request_classroom(invite,null) then
    raise exception 'An adult cannot join a classroom';
  end if;
  perform set_config('request.jwt.claim.sub',learner::text,true);
  if not public.bagyt_platform_request_classroom(null,'classroom-other@bagyt.example')
    or not public.bagyt_platform_request_classroom(invite,null)
    or public.bagyt_platform_access_panel()->>'requested' is distinct from 'Classroom counselor'
    or exists(select 1 from public.memberships) then
    raise exception 'The learner may correct a pending request without creating a membership';
  end if;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if public.bagyt_platform_confirm_classroom(learner,school,'9A')
    or public.bagyt_platform_access_panel()->'pending' <> '[]'::jsonb then
    raise exception 'Another counselor cannot see or confirm the replaced request';
  end if;
  perform set_config('request.jwt.claim.sub',counselor::text,true);
  if public.bagyt_platform_grant_classroom_tests(learner) <> 'unconfirmed'
    or public.bagyt_platform_counselor_roster()->'students' <> '[]'::jsonb
    or public.bagyt_platform_access_panel()->'pending'->0->>'student_id' <> learner::text then
    raise exception 'Pending requests must not grant access or list a learner in the roster';
  end if;
  if not public.bagyt_platform_confirm_classroom(learner,null,null) then
    raise exception 'Counselor must confirm the invitation';
  end if;
  if public.bagyt_platform_counselor_roster()->'students'->0->>'class_name' is distinct from '9A'
    or public.bagyt_platform_grant_classroom_tests(learner) <> 'empty' then
    raise exception 'Only a confirmed member may receive a code from available inventory';
  end if;

  perform set_config('request.jwt.claim.sub',admin::text,true);
  if public.bagyt_platform_fulfill_test_codes(request_id) <> 2 then
    raise exception 'The requested two codes must be issued';
  end if;
  if public.bagyt_platform_fulfill_test_codes(request_id) <> 0 then
    raise exception 'Admin issues exactly the requested number of codes, once';
  end if;
  perform set_config('request.jwt.claim.sub',counselor::text,true);
  if public.bagyt_platform_grant_classroom_tests(learner) <> 'granted' then
    raise exception 'One code must be granted';
  end if;
  if public.bagyt_platform_grant_classroom_tests(learner) <> 'already' then
    raise exception 'Repeat grant must preserve inventory';
  end if;
  if (select count(*) from jsonb_array_elements(public.bagyt_platform_access_panel()->'codes') c
      where c->>'state'='available') <> 1 then
    raise exception 'Exactly one code should remain available';
  end if;
  perform set_config('request.jwt.claim.sub',learner::text,true);
  if public.bagyt_platform_access_panel()->>'linked' is distinct from 'Classroom counselor'
    or public.bagyt_platform_qabilet_attempt('state',null,null)->>'status' is distinct from 'ready' then
    raise exception 'The bundle must unlock QABILET for the linked student';
  end if;
  if not exists(select 1 from public.bagyt_platform_entitlements() e where e.module='core' and e.active) then
    raise exception 'The bundle must also unlock the core assessments';
  end if;
end $$;

rollback;
