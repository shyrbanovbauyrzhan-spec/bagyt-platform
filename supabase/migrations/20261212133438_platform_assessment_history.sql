begin;
create table bagyt_private.assessment_runs (
  user_id uuid not null references public.profiles(id),
  submission_id uuid not null,
  module text not null check (module in ('interests','workstyle','klimov','gardner','holland','ennea')),
  version integer not null default 1 check (version = 1),
  answers smallint[] not null,
  completed_at timestamptz not null default clock_timestamp(),
  primary key (user_id,submission_id)
);
alter table bagyt_private.assessment_runs enable row level security;
revoke all on bagyt_private.assessment_runs from public,anon,authenticated;
create index platform_assessment_recent
  on bagyt_private.assessment_runs (user_id,module,completed_at desc,submission_id);

create function bagyt_private.assessment_results(p_module text,p_answers smallint[],p_submission uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := (select auth.uid());
  expected integer;
begin
  if not exists (select 1 from public.profiles where id = actor and role in ('student','adult')) then
    raise exception 'Learner account required' using errcode = '42501';
  end if;
  if p_module is not null then
    expected := case p_module when 'interests' then 12 when 'workstyle' then 8
      when 'klimov' then 10 when 'gardner' then 16 when 'holland' then 12 when 'ennea' then 18 end;
    if expected is null or p_submission is null or cardinality(p_answers) is distinct from expected
      or array_ndims(p_answers) is distinct from 1
      or exists (select 1 from unnest(p_answers) as a(value)
        where a.value is null or a.value not between 0 and (case when p_module = 'interests' then 2 else 4 end))
    then raise exception 'Invalid assessment responses' using errcode = '22023'; end if;

    if not exists (select 1 from bagyt_private.assessment_runs r where r.user_id=actor
      and r.submission_id=p_submission and r.module=p_module and r.answers=p_answers) then
      if p_module <> 'interests' and not exists (
        select 1 from public.codes c where c.redeemed_by=actor and c.module='core'
          and c.expires_at>clock_timestamp() and c.revoked_at is null
          and exists (select 1 from public.memberships m where m.student_id=actor
            and m.counselor_id=c.counselor_id and m.school_id=c.school_id)
        for share
      ) then raise exception 'Active core access required' using errcode = '42501'; end if;
      insert into bagyt_private.assessment_runs (user_id,submission_id,module,answers)
        values (actor,p_submission,p_module,p_answers)
        on conflict (user_id,submission_id) do nothing;
      if not exists (select 1 from bagyt_private.assessment_runs r where r.user_id=actor
        and r.submission_id=p_submission and r.module=p_module and r.answers=p_answers) then
        raise exception 'Submission ID already used' using errcode = '22023';
      end if;
    end if;
  end if;
  return (
    select coalesce(jsonb_agg(to_jsonb(run) order by run.completed_at desc),'[]'::jsonb)
    from (select distinct on (r.module) r.module,r.version,r.answers,r.completed_at
      from bagyt_private.assessment_runs r where r.user_id=actor
      order by r.module,r.completed_at desc,r.submission_id desc) run
  );
end;
$$;

create function public.bagyt_platform_assessment_results(p_module text default null,
  p_answers smallint[] default null,p_submission uuid default null)
returns jsonb language sql security invoker set search_path = ''
as $$ select bagyt_private.assessment_results(p_module,p_answers,p_submission); $$;

revoke execute on function bagyt_private.assessment_results(text,smallint[],uuid),
  public.bagyt_platform_assessment_results(text,smallint[],uuid) from public,anon,authenticated,service_role;
grant execute on function bagyt_private.assessment_results(text,smallint[],uuid),
  public.bagyt_platform_assessment_results(text,smallint[],uuid) to authenticated;
commit;
