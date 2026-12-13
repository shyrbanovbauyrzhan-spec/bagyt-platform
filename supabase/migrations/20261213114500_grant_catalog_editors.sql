begin;

create table bagyt_private.catalog_editors (
  user_id uuid primary key references public.profiles(id),
  assigned_by uuid not null references public.profiles(id)
);
alter table bagyt_private.catalog_editors enable row level security;
revoke all on bagyt_private.catalog_editors from public,anon,authenticated;

create table public.catalog_grant_history (
  program_group text not null check (program_group ~ '^BM?[0-9]{3}$'),
  year integer not null check (year between 2024 and 2100),
  general smallint check (general between 1 and 140),
  rural smallint check (rural between 1 and 140),
  awards integer check (awards>=0),
  source text not null check (char_length(source) <= 600 and source ~ '^https://[a-zA-Z0-9.-]+/[^[:space:]]+$'),
  primary key(program_group,year),
  check (general is not null or rural is not null or awards is not null)
);
alter table public.catalog_grant_history enable row level security;
revoke all on public.catalog_grant_history from public,anon,authenticated;
grant select on public.catalog_grant_history to anon,authenticated;
create policy read_catalog_grant_history on public.catalog_grant_history for select to anon,authenticated using (true);

create table bagyt_private.catalog_grant_audit (
  program_group text not null,
  year integer not null,
  edited_by uuid not null references public.profiles(id),
  content jsonb not null,
  edited_at timestamptz not null default clock_timestamp()
);
alter table bagyt_private.catalog_grant_audit enable row level security;
revoke all on bagyt_private.catalog_grant_audit from public,anon,authenticated;

create function bagyt_private.catalog_editor(p_email text,p_enabled boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  subject uuid;
  administrator boolean := exists(select 1 from public.profiles p where p.id=actor and p.role='admin');
begin
  if p_email is null then
    return administrator or exists(select 1 from bagyt_private.catalog_editors where user_id=actor);
  end if;
  if not administrator then raise exception 'Administrator role required' using errcode='42501'; end if;
  select p.id into subject from public.profiles p join auth.users u on u.id=p.id
  where p.role in ('adult','counselor') and u.email_confirmed_at is not null and lower(u.email)=lower(btrim(p_email));
  if not found then return false; end if;
  if p_enabled then
    insert into bagyt_private.catalog_editors(user_id,assigned_by) values(subject,actor) on conflict(user_id) do nothing;
  elsif p_enabled=false then
    delete from bagyt_private.catalog_editors where user_id=subject;
  else
    raise exception 'Specify whether to enable editing' using errcode='22023';
  end if;
  return true;
end $$;

create function bagyt_private.catalog_save_grant(p_group text,p_year integer,p_general smallint,
  p_rural smallint,p_awards integer,p_source text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  changed public.catalog_grant_history%rowtype;
begin
  if not bagyt_private.catalog_editor(null,null)
  then raise exception 'Catalog editor permission required' using errcode='42501'; end if;
  insert into public.catalog_grant_history(program_group,year,general,rural,awards,source)
    values(p_group,p_year,p_general,p_rural,p_awards,btrim(p_source))
    on conflict (program_group,year) do update set general=excluded.general,rural=excluded.rural,
      awards=excluded.awards,source=excluded.source
    returning * into changed;
  insert into bagyt_private.catalog_grant_audit(program_group,year,edited_by,content)
  values(p_group,p_year,actor,to_jsonb(changed));
  return true;
end $$;

create function public.bagyt_platform_catalog_editor(p_email text default null,p_enabled boolean default null)
returns boolean language sql security invoker set search_path = '' as $$
  select bagyt_private.catalog_editor(p_email,p_enabled);
$$;
create function public.bagyt_platform_catalog_save_grant(p_group text,p_year integer,p_general smallint,
  p_rural smallint,p_awards integer,p_source text)
returns boolean language sql security invoker set search_path = '' as $$
  select bagyt_private.catalog_save_grant(p_group,p_year,p_general,p_rural,p_awards,p_source);
$$;
revoke execute on function public.bagyt_platform_catalog_editor(text,boolean),bagyt_private.catalog_editor(text,boolean),
  public.bagyt_platform_catalog_save_grant(text,integer,smallint,smallint,integer,text),
  bagyt_private.catalog_save_grant(text,integer,smallint,smallint,integer,text) from public,anon,authenticated,service_role;
grant execute on function public.bagyt_platform_catalog_editor(text,boolean),bagyt_private.catalog_editor(text,boolean),
  public.bagyt_platform_catalog_save_grant(text,integer,smallint,smallint,integer,text),
  bagyt_private.catalog_save_grant(text,integer,smallint,smallint,integer,text) to authenticated;

commit;
