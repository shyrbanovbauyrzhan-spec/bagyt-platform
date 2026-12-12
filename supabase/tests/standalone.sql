begin;

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000011', 'issuer@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000012', 'adult@bagyt.example', now()),
  ('00000000-0000-4000-8000-000000000013', 'learner@bagyt.example', now());

insert into public.profiles (id, role, display_name) values
  ('00000000-0000-4000-8000-000000000011', 'admin', 'Demo issuer'),
  ('00000000-0000-4000-8000-000000000012', 'adult', 'Demo adult'),
  ('00000000-0000-4000-8000-000000000013', 'student', 'Demo learner');

set local role authenticated;
do $$
declare
  tokens text[];
  first_id uuid;
begin
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000011', true);
  select array_agg(code) into tokens from public.bagyt_platform_issue_standalone(2);
  if cardinality(tokens) is distinct from 2 or tokens[1] = tokens[2] then
    raise exception 'Administrator must receive two unique standalone tokens';
  end if;
  if public.bagyt_platform_redeem(tokens[1]) is not null then
    raise exception 'Administrators must use a learner account to redeem a code';
  end if;

  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000012', true);
  begin
    perform public.bagyt_platform_issue_standalone(1);
    raise exception 'Learners cannot issue codes';
  exception when insufficient_privilege then null;
  end;
  if public.bagyt_platform_redeem_standalone(lower(tokens[1])) is distinct from 'qabilet'
    or public.bagyt_platform_redeem(tokens[1]) is distinct from 'qabilet' then
    raise exception 'Unlinked adults must redeem standalone tokens idempotently';
  end if;
  if (select count(*) from public.bagyt_platform_entitlements() where module = 'qabilet' and active) <> 1 then
    raise exception 'Redeeming must activate exactly one entitlement';
  end if;

  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000013', true);
  if public.bagyt_platform_redeem(tokens[1]) is not null
    or exists (select 1 from public.bagyt_platform_entitlements()) then
    raise exception 'Another learner must neither redeem nor see an already claimed token';
  end if;
  if public.bagyt_platform_redeem(tokens[2]) is distinct from 'qabilet' then
    raise exception 'Unlinked students must also be able to redeem standalone tokens';
  end if;

  reset role;
  select id into strict first_id from public.codes
  where token_hash = sha256(convert_to(tokens[1], 'UTF8'));
  set local role authenticated;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000011', true);
  if not public.bagyt_platform_revoke(first_id) then raise exception 'Revocation failed'; end if;
  perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000012', true);
  if not exists (select 1 from public.bagyt_platform_entitlements() where module = 'qabilet' and not active)
    or public.bagyt_platform_redeem(tokens[1]) is not null then
    raise exception 'Revocation must preserve historical entitlement and block access';
  end if;
end;
$$;
reset role;
set local role anon;
do $$
begin
  begin
    perform public.bagyt_platform_entitlements();
    raise exception 'Anonymous entitlements must be inaccessible';
  exception when insufficient_privilege then null;
  end;
end;
$$;
rollback;
