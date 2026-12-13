begin;
insert into auth.users(id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000131','catalog-student@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000132','catalog-editor@bagyt.example',now()),
  ('00000000-0000-4000-8000-000000000133','catalog-admin@bagyt.example',now());
insert into public.profiles(id,role,display_name) values
  ('00000000-0000-4000-8000-000000000131','student','Catalog student'),
  ('00000000-0000-4000-8000-000000000132','adult','Catalog editor'),
  ('00000000-0000-4000-8000-000000000133','admin','Catalog admin');

set local role authenticated;
do $$
declare
  editor constant text := '00000000-0000-4000-8000-000000000132';
  administrator constant text := '00000000-0000-4000-8000-000000000133';
begin
  perform set_config('request.jwt.claim.sub',editor,true);
  if public.bagyt_platform_catalog_editor() then raise exception 'No implicit editor rights'; end if;
  begin
    perform public.bagyt_platform_catalog_editor('catalog-editor@bagyt.example',true);
    raise exception 'Editors cannot assign their own rights';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.jwt.claim.sub',administrator,true);
  if public.bagyt_platform_catalog_editor('catalog-student@bagyt.example',true)
     or not public.bagyt_platform_catalog_editor('catalog-editor@bagyt.example',true) then
    raise exception 'Only a verified staff or adult account can receive editor permissions';
  end if;
  perform set_config('request.jwt.claim.sub',editor,true);
  perform public.bagyt_platform_catalog_save_grant('B999',2026,119::smallint,null,100,'https://example.org/synthetic');
  if not exists(select 1 from public.catalog_grant_history where program_group='B999' and general=119) then
    raise exception 'Authorized edit should publish';
  end if;
  perform set_config('request.jwt.claim.sub',administrator,true);
  perform public.bagyt_platform_catalog_editor('catalog-editor@bagyt.example',false);
  perform set_config('request.jwt.claim.sub',editor,true);
  begin
    perform public.bagyt_platform_catalog_save_grant('B999',2026,120::smallint,null,100,'https://example.org/synthetic');
    raise exception 'Revocation must remove write access';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
set local role anon;
do $$
begin
  if not exists(select 1 from public.catalog_grant_history where program_group='B999' and general=119) then
    raise exception 'Published history must be anonymously readable';
  end if;
  begin
    update public.catalog_grant_history set general=1 where program_group='B999';
    raise exception 'Public traffic must not alter data';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
