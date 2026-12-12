begin;
insert into auth.users(id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000071','suite-one@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000072','suite-two@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000073','suite-coach@bagyt.example',now());
insert into public.profiles(id,role,display_name) values
  ('00000000-0000-4000-8000-000000000071','student','Learner One'),
  ('00000000-0000-4000-8000-000000000072','student','Learner Two'),
  ('00000000-0000-4000-8000-000000000073','counselor','Coach');
insert into public.schools(id,name) values ('00000000-0000-4000-8000-000000000074','Suite school');
insert into public.memberships(student_id,counselor_id,school_id,class_name) values
  ('00000000-0000-4000-8000-000000000071','00000000-0000-4000-8000-000000000073','00000000-0000-4000-8000-000000000074','9A');
set local role authenticated;
do $$
declare
  actor constant uuid := '00000000-0000-4000-8000-000000000071';
  coach constant uuid := '00000000-0000-4000-8000-000000000073';
  school constant uuid := '00000000-0000-4000-8000-000000000074';
  submission constant uuid := '00000000-0000-4000-8000-000000000075';
  answers smallint[] := array_fill(1::smallint,array[12]);
  more smallint[] := array_fill(3::smallint,array[12]);
begin
  perform set_config('request.jwt.claim.sub',actor::text,true);
  if jsonb_array_length(public.bagyt_platform_assessment_results('interests',answers,submission)) is distinct from 1 then
    raise exception 'Questionnaire access must be open to the learner';
  end if;
  perform public.bagyt_platform_assessment_results('interests',answers,submission);
  begin
    perform public.bagyt_platform_assessment_results('interests',array_fill(2::smallint,array[12]),submission);
    raise exception 'A changed retry must not replace a saved response';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.bagyt_platform_assessment_results('holland',more,gen_random_uuid());
    raise exception 'Core test without access must be denied';
  exception when insufficient_privilege then null;
  end;
  reset role;
  insert into public.codes (token_hash,issued_by,module,school_id,counselor_id,expires_at,redeemed_by,redeemed_at)
  values (sha256(convert_to('suite-core','UTF8')),coach,'core',school,coach,now()+interval '1 day',actor,now());
  set local role authenticated;
  perform set_config('request.jwt.claim.sub',actor::text,true);
  if jsonb_array_length(public.bagyt_platform_assessment_results('holland',more,gen_random_uuid())) is distinct from 2 then
    raise exception 'An active core code must enable additional results';
  end if;
  begin
    perform public.bagyt_platform_assessment_results('klimov',more,gen_random_uuid());
    raise exception 'Wrong number of answers must be denied';
  exception when invalid_parameter_value then null;
  end;
  perform set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000072',true);
  if public.bagyt_platform_assessment_results() <> '[]'::jsonb then
    raise exception 'Another learner must not be able to view these assessments';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  begin
    perform public.bagyt_platform_assessment_results();
    raise exception 'Counselors have access only to the separately authorized QABILET reports';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
