begin;

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000051','qabilet-issuer@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000052','qabilet-student@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000053','qabilet-counselor@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000054','qabilet-other@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000055','qabilet-other-student@bagyt.example',now());

insert into public.profiles (id, role, display_name) values
  ('00000000-0000-4000-8000-000000000051','admin','Issuer'),
  ('00000000-0000-4000-8000-000000000052','student','Learner'),
  ('00000000-0000-4000-8000-000000000053','counselor','Counselor'),
  ('00000000-0000-4000-8000-000000000054','counselor','Unrelated counselor'),
  ('00000000-0000-4000-8000-000000000055','student','Unrelated learner');

insert into public.schools (id,name) values ('00000000-0000-4000-8000-000000000056','QABILET fixture school');
insert into public.memberships (student_id,counselor_id,school_id,class_name) values
  ('00000000-0000-4000-8000-000000000052','00000000-0000-4000-8000-000000000053',
   '00000000-0000-4000-8000-000000000056','9A');

insert into public.codes (id,token_hash,issued_by,module,school_id,counselor_id,expires_at,redeemed_by,redeemed_at)
values ('00000000-0000-4000-8000-000000000057',sha256(convert_to('QABILET fixture token','UTF8')),
  '00000000-0000-4000-8000-000000000051','qabilet','00000000-0000-4000-8000-000000000056',
  '00000000-0000-4000-8000-000000000053',now() + interval '1 day','00000000-0000-4000-8000-000000000052',now());

set local role authenticated;
do $$
declare
  learner constant uuid := '00000000-0000-4000-8000-000000000052';
  counselor constant uuid := '00000000-0000-4000-8000-000000000053';
  outsider constant uuid := '00000000-0000-4000-8000-000000000054';
  other_learner constant uuid := '00000000-0000-4000-8000-000000000055';
  code_id constant uuid := '00000000-0000-4000-8000-000000000057';
  attempt_id uuid;
  state jsonb;
  report jsonb;
begin
  perform set_config('request.jwt.claim.sub',learner::text,true);
  if public.bagyt_platform_qabilet_attempt('answer',1,5)->>'status' is distinct from 'ready' then
    raise exception 'An unstarted question must not accept an answer';
  end if;
  state := public.bagyt_platform_qabilet_attempt('next',1);
  if state->>'status' is distinct from 'question' or (state->>'remaining_ms')::integer <= 0 then
    raise exception 'Starting must open the first timed question';
  end if;
  if public.bagyt_platform_qabilet_attempt('answer',1,0)->>'item' is distinct from '1'
    or public.bagyt_platform_qabilet_attempt('answer',2,4)->>'item' is distinct from '1' then
    raise exception 'An early skip and an out-of-order answer must not advance';
  end if;

  perform public.bagyt_platform_qabilet_attempt('answer',1,2);
  if public.bagyt_platform_qabilet_attempt('answer',1,5)->>'item' is distinct from '2'
    or (select choice from public.answers where item_no=1) is distinct from 2 then
    raise exception 'A replay must not overwrite a confirmed answer';
  end if;
  select id into strict attempt_id from public.attempts;
  perform public.bagyt_platform_qabilet_attempt('next',2);
  if public.bagyt_platform_qabilet_attempt()->>'item' is distinct from '2' then
    raise exception 'A new request must resume the open question';
  end if;

  perform set_config('request.jwt.claim.sub',counselor::text,true);
  if public.bagyt_platform_qabilet_counselor_results() <> '[]'::jsonb
    or public.bagyt_platform_qabilet_counselor_results(attempt_id) is not null then
    raise exception 'Unfinished attempts must stay private';
  end if;

  reset role;
  update public.attempts a set qabilet_deadline = clock_timestamp() - interval '1 second' where a.id=attempt_id;
  set local role authenticated;
  perform set_config('request.jwt.claim.sub',learner::text,true);
  perform public.bagyt_platform_qabilet_attempt('answer',2,5);
  if (select choice from public.answers where item_no=2) is distinct from 0 then
    raise exception 'A late answer must be recorded as skipped';
  end if;

  for i in 3..210 loop
    perform public.bagyt_platform_qabilet_attempt('next',i);
    state := public.bagyt_platform_qabilet_attempt('answer',i,i % 5 + 1);
    if i % 25 = 0 and state->>'status' is distinct from 'break' then
      raise exception 'Break missing after question %', i;
    end if;
  end loop;
  report := state->'report';
  if state->>'status' is distinct from 'completed'
    or report->>'answered' is distinct from '209'
    or jsonb_array_length(report->'scores'->'talents') is distinct from 34
    or jsonb_array_length(report->'scores'->'interests') is distinct from 5 then
    raise exception 'Completing must store a scored result';
  end if;
  if public.bagyt_platform_qabilet_attempt('next',1)->'report' is distinct from report
    or (select count(*) from public.attempts) <> 1 then
    raise exception 'A completed run must stay immutable';
  end if;

  perform set_config('request.jwt.claim.sub',other_learner::text,true);
  if public.bagyt_platform_qabilet_attempt('next',1)->>'status' is distinct from 'unavailable'
    or exists (select 1 from public.results) then
    raise exception 'An unrelated learner must not see the report or start without a code';
  end if;
  begin
    perform public.bagyt_platform_qabilet_counselor_results(attempt_id);
    raise exception 'Learners must not use counselor access';
  exception when insufficient_privilege then null;
  end;

  perform set_config('request.jwt.claim.sub', outsider::text, true);
  if public.bagyt_platform_qabilet_counselor_results() <> '[]'::jsonb
    or public.bagyt_platform_qabilet_counselor_results(attempt_id) is not null then
    raise exception 'An unrelated counselor must not list or fetch a report';
  end if;

  perform set_config('request.jwt.claim.sub', counselor::text, true);
  if jsonb_array_length(public.bagyt_platform_qabilet_counselor_results()) is distinct from 1
    or public.bagyt_platform_qabilet_counselor_results(attempt_id)->'report' is distinct from report
    or exists (select 1 from public.answers) then
    raise exception 'The assigned counselor must see only the report, without raw answers';
  end if;

  reset role;
  update public.codes set expires_at = now() - interval '1 day' where id=code_id;
  update public.memberships set counselor_id=outsider where student_id=learner;
  set local role authenticated;
  perform set_config('request.jwt.claim.sub',learner::text,true);
  if public.bagyt_platform_qabilet_attempt()->'report' is distinct from report then
    raise exception 'Learners must keep completed reports after expiration';
  end if;
  perform set_config('request.jwt.claim.sub',counselor::text,true);
  if public.bagyt_platform_qabilet_counselor_results(attempt_id) is not null then
    raise exception 'Changing assignment must remove the former counselor’s access';
  end if;
end;
$$;

reset role;
set local role anon;
do $$
begin
  begin
    perform public.bagyt_platform_qabilet_attempt();
    raise exception 'Anonymous callers must not open an attempt';
  exception when insufficient_privilege then null;
  end;
end;
$$;

rollback;
