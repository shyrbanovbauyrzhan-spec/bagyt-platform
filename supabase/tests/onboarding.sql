begin;

insert into auth.users (id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000061','join-learner@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000062','join-counselor@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000063','join-other@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000064','join-unverified@bagyt.example',null),
  ('00000000-0000-4000-8000-000000000065','join-adult@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000066','join-staff@bagyt.example',now());

insert into public.profiles (id,role,display_name) values
  ('00000000-0000-4000-8000-000000000062','counselor','Assigned counselor'),
  ('00000000-0000-4000-8000-000000000063','counselor','Other counselor');
insert into bagyt_private.staff (id,role,name) values
  ('00000000-0000-4000-8000-000000000066','counselor','Staff account');
insert into public.schools (id,name) values
  ('00000000-0000-4000-8000-000000000067','Onboarding QA School');
insert into public.school_counselors (school_id,counselor_id) values
  ('00000000-0000-4000-8000-000000000067','00000000-0000-4000-8000-000000000062');

set local role authenticated;
do $$
declare
  learner constant text := '00000000-0000-4000-8000-000000000061';
  counselor constant text := '00000000-0000-4000-8000-000000000062';
  outsider constant text := '00000000-0000-4000-8000-000000000063';
  school constant uuid := '00000000-0000-4000-8000-000000000067';
  invite text;
  preview jsonb;
begin
  perform set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000064',true);
  if public.bagyt_platform_learner_onboarding('Unverified learner','student') then
    raise exception 'An unverified account cannot create a profile';
  end if;
  perform set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000066',true);
  if public.bagyt_platform_learner_onboarding('Staff member','student') then
    raise exception 'A staff account cannot become a learner';
  end if;
  perform set_config('request.jwt.claim.sub',learner,true);
  begin
    perform public.bagyt_platform_learner_onboarding('Test learner','admin');
    raise exception 'A learner cannot obtain the admin role';
  exception when invalid_parameter_value then null;
  end;
  if not public.bagyt_platform_learner_onboarding('Test learner','student') then
    raise exception 'Could not create the confirmed learner’s profile';
  end if;
  if not public.bagyt_platform_learner_onboarding('Other name','adult') then
    raise exception 'Learner signup must be safe to retry';
  end if;
  if (select role from public.profiles) is distinct from 'student' then
    raise exception 'Learner signup must preserve existing role';
  end if;
  perform set_config('request.jwt.claim.sub',outsider,true);
  begin
    perform public.bagyt_platform_issue_learner_invite(school,'join-learner@bagyt.example','9A');
    raise exception 'Counselor must be assigned to the school';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.jwt.claim.sub',counselor,true);
  invite := public.bagyt_platform_issue_learner_invite(school,'JOIN-LEARNER@bagyt.example','9A');
  perform set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000065',true);
  perform public.bagyt_platform_learner_onboarding('Other learner','student');
  if public.bagyt_platform_learner_invite(invite,false) is not null
    or public.bagyt_platform_learner_invite(invite,true) is not null then
    raise exception 'Only the intended email can inspect or claim the invite';
  end if;
  perform set_config('request.jwt.claim.sub',learner,true);
  preview := public.bagyt_platform_learner_invite(lower(invite),false);
  if preview->>'counselor' is distinct from 'Assigned counselor' or preview->>'class_name' is distinct from '9A'
     or exists(select 1 from public.memberships) then
    raise exception 'Preview must disclose the assignment without linking';
  end if;
  if public.bagyt_platform_learner_invite(invite,true)->>'accepted' is distinct from 'true'
    or public.bagyt_platform_learner_invite(invite,true)->>'accepted' is distinct from 'true' then
    raise exception 'Accepting must link once and be safe to retry';
  end if;
  perform set_config('request.jwt.claim.sub',outsider,true);
  if public.bagyt_platform_counselor_roster()->'students' <> '[]'::jsonb then
    raise exception 'Another counselor must not see the student';
  end if;
  perform set_config('request.jwt.claim.sub',counselor,true);
  if public.bagyt_platform_counselor_roster()->'students'->0->>'class_name' is distinct from '9A' then
    raise exception 'The assigned counselor must see the learner';
  end if;
end;
$$;

reset role;
set local role anon;
do $$
begin
  begin
    perform public.bagyt_platform_learner_invite('JOIN-00000000000000000000000000000000',false);
    raise exception 'Anonymous access to invitations must be denied';
  exception when insufficient_privilege then null;
  end;
end;
$$;
rollback;
