begin;
insert into auth.users(id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000121','workspace-one@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000122','workspace-coach@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000123','workspace-other@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000125','workspace-admin@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000126','workspace-client@bagyt.example',now());
insert into public.profiles(id,role,display_name) values
  ('00000000-0000-4000-8000-000000000121','student','Workspace Learner'),
  ('00000000-0000-4000-8000-000000000122','counselor','Workspace Counselor'),
  ('00000000-0000-4000-8000-000000000123','counselor','Workspace Outsider'),
  ('00000000-0000-4000-8000-000000000125','admin','Workspace Admin'),
  ('00000000-0000-4000-8000-000000000126','adult','Workspace Client');
insert into public.schools(id,name) values ('00000000-0000-4000-8000-000000000124','Workspace School');
insert into public.school_counselors(school_id,counselor_id)
values ('00000000-0000-4000-8000-000000000124','00000000-0000-4000-8000-000000000122');

set local role authenticated;
do $$
declare
  student constant uuid := '00000000-0000-4000-8000-000000000121';
  coach constant uuid := '00000000-0000-4000-8000-000000000122';
  outsider constant uuid := '00000000-0000-4000-8000-000000000123';
  school constant uuid := '00000000-0000-4000-8000-000000000124';
  message constant uuid := gen_random_uuid();
  admin constant text := '00000000-0000-4000-8000-000000000125';
  client constant text := '00000000-0000-4000-8000-000000000126';
  response jsonb;
  request_id uuid;
  token text;
begin
  perform set_config('request.jwt.claim.sub',coach::text,true);
  if public.bagyt_platform_counselor_handle('@BAGYT_COACH') <> 'bagyt_coach' then
    raise exception 'Counselor handle must normalize case';
  end if;
  perform set_config('request.jwt.claim.sub',student::text,true);
  if not public.bagyt_platform_request_classroom(null,'@BAGYT_COACH') then
    raise exception 'Student can request a counselor by handle';
  end if;
  if public.bagyt_platform_counselor_thread() is not null then
    raise exception 'Pending membership must not enable chat';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  if not public.bagyt_platform_confirm_classroom(student,school,'9A') then
    raise exception 'Counselor must be able to confirm the request';
  end if;
  perform public.bagyt_platform_counselor_thread(student,'chat','A synthetic message',message);
  response := public.bagyt_platform_counselor_thread(student,'chat','A synthetic message',message);
  if jsonb_array_length(response) <> 1 then
    raise exception 'A retry must not duplicate a message';
  end if;
  response := public.bagyt_platform_counselor_thread(student,'plan','A synthetic plan',gen_random_uuid());
  if response->0->>'kind' is distinct from 'plan' then
    raise exception 'Counselor should be able to save a diary plan';
  end if;
  perform set_config('request.jwt.claim.sub',student::text,true);
  response := public.bagyt_platform_counselor_thread();
  if response->0->>'mine' is distinct from 'false' or response->0->>'body' <> 'A synthetic message' then
    raise exception 'Linked student can see the conversation';
  end if;
  if public.bagyt_platform_counselor_thread(null,'diary') is not null then
    raise exception 'A student cannot see private diary entries';
  end if;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if public.bagyt_platform_counselor_thread(student) is not null
    or public.bagyt_platform_counselor_thread(student,'diary') is not null then
    raise exception 'A different counselor cannot see the thread or notes';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  perform public.bagyt_platform_consultation_codes(school,2);
  if public.bagyt_platform_consultation_codes() <> '[]'::jsonb then
    raise exception 'A counselor request cannot issue its own consultation codes';
  end if;
  perform set_config('request.jwt.claim.sub',admin,true);
  request_id := (select (x->>'id')::uuid from jsonb_array_elements(public.bagyt_platform_access_panel()->'requests') x
    where x->>'counselor'='Workspace Counselor' and x->>'consultation'='true');
  if public.bagyt_platform_fulfill_test_codes(request_id) is distinct from 2 then
    raise exception 'Administrator must issue exactly the consultation quantity';
  end if;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if public.bagyt_platform_consultation_codes() <> '[]'::jsonb then
    raise exception 'Another counselor cannot read the raw consultation tokens';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  token := public.bagyt_platform_consultation_codes()->0->>'code';
  perform set_config('request.jwt.claim.sub',client,true);
  if public.bagyt_platform_redeem_standalone(token) is distinct from 'qabilet' then
    raise exception 'Consultation code must open QABILET without a classroom';
  end if;
  perform set_config('request.jwt.claim.sub',student::text,true);
  if public.bagyt_platform_redeem_standalone(token) is not null then
    raise exception 'A second person cannot redeem the same consultation code';
  end if;
  perform set_config('request.jwt.claim.sub',coach::text,true);
  if not exists(select 1 from jsonb_array_elements(public.bagyt_platform_consultation_codes()) x
    where x->>'state'='used' and x->>'code' is null) then
    raise exception 'Counselor should see activated status without revealing the spent token';
  end if;
end $$;
rollback;
