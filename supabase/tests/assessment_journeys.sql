begin;
insert into auth.users(id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000111','journey-one@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000112','journey-two@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000113','journey-coach@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000114','journey-other@bagyt.example',now());
insert into public.profiles(id,role,display_name) values
  ('00000000-0000-4000-8000-000000000111','student','Journey Learner'),
  ('00000000-0000-4000-8000-000000000112','adult','Journey Adult'),
  ('00000000-0000-4000-8000-000000000113','counselor','Journey Coach'),
  ('00000000-0000-4000-8000-000000000114','counselor','Journey Outsider');
insert into public.schools(id,name) values ('00000000-0000-4000-8000-000000000115','Journey school');
insert into public.school_counselors(school_id,counselor_id)
values ('00000000-0000-4000-8000-000000000115','00000000-0000-4000-8000-000000000113');
insert into public.memberships(student_id,counselor_id,school_id,class_name) values
  ('00000000-0000-4000-8000-000000000111','00000000-0000-4000-8000-000000000113','00000000-0000-4000-8000-000000000115','11A');

set local role authenticated;
do $$
declare
  learner constant uuid := '00000000-0000-4000-8000-000000000111';
  adult constant uuid := '00000000-0000-4000-8000-000000000112';
  coach constant uuid := '00000000-0000-4000-8000-000000000113';
  outsider constant uuid := '00000000-0000-4000-8000-000000000114';
  draft_id constant uuid := '00000000-0000-4000-8000-000000000116';
  answers smallint[] := array_fill(1::smallint,array[12]);
  response jsonb;
begin
  perform set_config('request.jwt.claim.sub',learner::text,true);
  perform public.bagyt_platform_intake(18::smallint,11::smallint,'prepare');
  if public.bagyt_platform_intake()->>'grade' is distinct from '11' then
    raise exception 'An 18-year-old in school keeps the school track';
  end if;
  response := public.bagyt_platform_assessment_draft('interests',array[1,2]::smallint[],draft_id,0);
  if response->>'revision' <> '1' or response->>'saved' <> 'true' then
    raise exception 'Initial draft must save';
  end if;
  response := public.bagyt_platform_assessment_draft('interests',array[1,2]::smallint[],draft_id,0);
  if response->>'revision' <> '1' or response->>'saved' <> 'true' then
    raise exception 'Exact retry must succeed without changing revision';
  end if;
  response := public.bagyt_platform_assessment_draft('interests',array[0,2]::smallint[],draft_id,0);
  if response->>'saved' <> 'false' or response->'answers' <> '[1,2]'::jsonb then
    raise exception 'A stale device cannot overwrite newer answers';
  end if;
  perform public.bagyt_platform_assessment_draft('interests',answers,draft_id,1);
  perform public.bagyt_platform_assessment_results('interests',answers,draft_id);
  if public.bagyt_platform_assessment_draft('interests')->>'completed' <> 'true' then
    raise exception 'Completed draft must be distinguishable from a resumable draft';
  end if;
  perform set_config('request.jwt.claim.sub',adult::text,true);
  if public.bagyt_platform_intake() is not null
    or public.bagyt_platform_assessment_draft('interests')->'answers' <> '[]'::jsonb
    or public.bagyt_platform_counselor_portfolio(learner) is not null then
    raise exception 'Another account must not have access';
  end if;
  perform public.bagyt_platform_intake(28::smallint,null,'change');
  if public.bagyt_platform_intake()->>'grade' is not null then
    raise exception 'An adult intake must not invent a grade';
  end if;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if public.bagyt_platform_counselor_portfolio(learner) is not null then
    raise exception 'Other counselors must not have access';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  response := public.bagyt_platform_counselor_portfolio(learner);
  if response->>'student' is distinct from 'Journey Learner'
    or response->'runs'->0->>'module' is distinct from 'interests'
    or response ? 'age' then
    raise exception 'Confirmed counselor should receive only the report inputs';
  end if;
end $$;
rollback;
