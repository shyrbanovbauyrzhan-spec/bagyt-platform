begin;

alter table public.attempts add column qabilet_deadline timestamptz;

create unique index qabilet_one_pilot_attempt_per_learner
  on public.attempts (user_id) where version = 'qabilet-pilot-v1';

create index if not exists bagyt_memberships_counselor_students
  on public.memberships (counselor_id, student_id);

-- This frozen key mirrors qabilet-bank.js. New banks require their own version.
create function bagyt_private.qabilet_pilot_score(p_attempt uuid)
returns jsonb language sql stable security invoker set search_path = ''
as $$
  with talent_key as (
    select block * 34 + position + 1 as item_no, 'talents'::text as dimension,
           (position * 11 + block) % width + 1 as left_id,
           ((position * 11 + block) % width + shift) % width + 1 as right_id
    from (values (0,34,7),(1,34,13),(2,34,19),(3,34,25),(4,34,29),(5,10,3))
      as b(block,width,shift)
    cross join lateral generate_series(0,width - 1) as position
  ), item_key as (
    select * from talent_key
    union all
    select base + (shift - 1) * 5 + position + 1, dimension,
           position + 1, (position + shift) % 5 + 1
    from (values (180,'values'),(190,'motivation'),(200,'interests')) as d(base,dimension)
    cross join generate_series(1,2) as shift
    cross join generate_series(0,4) as position
  ), trait_scores as (
    select k.dimension, side.id,
           coalesce(sum(side.points) filter (where a.choice > 0),0) as sum,
           count(*) filter (where a.choice > 0) as answered
    from item_key k
    join public.answers a on a.attempt_id = p_attempt and a.item_no = k.item_no
    cross join lateral (values (k.left_id, 3 - a.choice), (k.right_id, a.choice - 3))
      as side(id,points)
    group by k.dimension, side.id
  ), grouped as (
    select dimension, jsonb_agg(jsonb_build_object('id',id,'sum',sum,'answered',answered)
      order by sum::numeric / greatest(answered,1) desc, id) as entries
    from trait_scores group by dimension
  )
  select jsonb_build_object(
    'total',210,
    'answered',(select count(*) from public.answers where attempt_id = p_attempt and choice > 0),
    'scores',(select jsonb_object_agg(dimension,entries) from grouped)
  );
$$;

create function bagyt_private.qabilet_attempt(p_action text, p_item integer, p_choice integer)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  permitted_code uuid;
  run public.attempts%rowtype;
  item integer;
  at_time timestamptz;
  saved_report jsonb;
begin
  if not exists (select 1 from public.profiles where id = actor and role in ('student','adult')) then
    raise exception 'Learner account required' using errcode = '42501';
  end if;
  if p_action is null or p_action not in ('state','next','answer')
    or (p_action = 'next' and (p_item is null or p_item not between 1 and 210))
    or (p_action = 'answer' and (p_item is null or p_item not between 1 and 210
      or p_choice is null or p_choice not between 0 and 5)) then
    raise exception 'Invalid QABILET request' using errcode = '22023';
  end if;

  select * into run from public.attempts
    where user_id = actor and version = 'qabilet-pilot-v1'
    for update;
  if run.completed_at is not null then
    select report into strict saved_report from public.results where attempt_id = run.id;
    return jsonb_build_object('status','completed','report',saved_report);
  end if;

  select c.id into permitted_code from public.codes c
  where c.redeemed_by = actor and c.module = 'qabilet'
    and c.revoked_at is null and c.expires_at > clock_timestamp()
    and ((c.school_id is null and c.counselor_id is null) or exists (
      select 1 from public.memberships m where m.student_id = actor
        and m.counselor_id = c.counselor_id and m.school_id = c.school_id))
  order by (c.id = run.code_id) desc nulls last, c.expires_at desc, c.id
  limit 1 for share of c;
  if permitted_code is null then return jsonb_build_object('status','unavailable'); end if;

  if run.id is null then
    if p_action <> 'next' or p_item <> 1 then
      return jsonb_build_object('status','ready','item',1);
    end if;
    insert into public.attempts (user_id, code_id, version)
      values (actor, permitted_code, 'qabilet-pilot-v1')
      on conflict (user_id) where version = 'qabilet-pilot-v1' do nothing;
    select * into strict run from public.attempts
      where user_id = actor and version = 'qabilet-pilot-v1' for update;
    -- Another session may have completed the attempt while this request waited.
    if run.completed_at is not null then
      select report into strict saved_report from public.results where attempt_id = run.id;
      return jsonb_build_object('status','completed','report',saved_report);
    end if;
  end if;

  select coalesce(max(item_no),0) + 1 into item from public.answers where attempt_id = run.id;
  at_time := clock_timestamp();
  if p_action <> 'state' and permitted_code <> run.code_id then
    update public.attempts set code_id = permitted_code where id = run.id;
  end if;
  if p_action = 'next' and p_item = item and run.qabilet_deadline is null then
    run.qabilet_deadline := at_time + interval '30 seconds';
    update public.attempts set qabilet_deadline = run.qabilet_deadline where id = run.id;
  elsif p_action = 'answer' and p_item = item and run.qabilet_deadline is not null
    and (p_choice > 0 or at_time >= run.qabilet_deadline) then
    insert into public.answers (attempt_id,item_no,choice)
      values (run.id,item,case when at_time >= run.qabilet_deadline then 0 else p_choice end);
    if item = 210 then
      saved_report := bagyt_private.qabilet_pilot_score(run.id);
      insert into public.results (attempt_id, report, algorithm_version)
        values (run.id, saved_report, 'qabilet-pilot-v1');
      update public.attempts set qabilet_deadline = null, completed_at = at_time where id = run.id;
      return jsonb_build_object('status','completed','report',saved_report);
    end if;
    item := item + 1;
    run.qabilet_deadline := null;
    update public.attempts set qabilet_deadline = null where id = run.id;
  end if;

  if run.qabilet_deadline is not null then
    return jsonb_build_object('status','question','item',item,
      'remaining_ms',greatest(0,floor(extract(epoch from (run.qabilet_deadline - clock_timestamp())) * 1000)::integer));
  end if;
  return jsonb_build_object('status',case when item > 1 and (item - 1) % 25 = 0
    then 'break' else 'ready' end,'item',item);
end;
$$;

create function bagyt_private.qabilet_counselor_results(p_attempt uuid, p_offset integer)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
begin
  if not exists (select 1 from public.profiles where id = actor and role = 'counselor') then
    raise exception 'Counselor account required' using errcode = '42501';
  end if;
  if p_attempt is not null then
    return (
      select jsonb_build_object('student',s.display_name,'class_name',m.class_name,
        'completed_at',a.completed_at,'report',r.report)
      from public.memberships m
      join public.profiles s on s.id = m.student_id and s.role = 'student'
      join public.attempts a on a.user_id = s.id
      join public.results r on r.attempt_id = a.id
      where m.counselor_id = actor and a.id = p_attempt
        and a.completed_at is not null and a.version = 'qabilet-pilot-v1'
    );
  end if;
  return (
    select coalesce(jsonb_agg(to_jsonb(recent) order by recent.completed_at desc, recent.id desc),'[]'::jsonb)
    from (
      select a.id, s.display_name as student, m.class_name, a.completed_at
      from public.memberships m
      join public.profiles s on s.id = m.student_id and s.role = 'student'
      join public.attempts a on a.user_id = s.id
      join public.results r on r.attempt_id = a.id
      where m.counselor_id = actor and a.completed_at is not null and a.version = 'qabilet-pilot-v1'
      order by a.completed_at desc, a.id desc
      limit 26 offset greatest(0,coalesce(p_offset,0))
    ) recent
  );
end;
$$;

create function public.bagyt_platform_qabilet_attempt(
  p_action text default 'state', p_item integer default null, p_choice integer default null
) returns jsonb language sql security invoker set search_path = ''
as $$ select bagyt_private.qabilet_attempt(p_action,p_item,p_choice); $$;

create function public.bagyt_platform_qabilet_counselor_results(
  p_attempt uuid default null, p_offset integer default 0
) returns jsonb language sql stable security invoker set search_path = ''
as $$ select bagyt_private.qabilet_counselor_results(p_attempt,p_offset); $$;

revoke execute on function bagyt_private.qabilet_pilot_score(uuid),
  bagyt_private.qabilet_attempt(text,integer,integer),
  bagyt_private.qabilet_counselor_results(uuid,integer),
  public.bagyt_platform_qabilet_attempt(text,integer,integer),
  public.bagyt_platform_qabilet_counselor_results(uuid,integer)
  from public, anon, authenticated, service_role;
grant execute on function bagyt_private.qabilet_attempt(text,integer,integer),
  bagyt_private.qabilet_counselor_results(uuid,integer),
  public.bagyt_platform_qabilet_attempt(text,integer,integer),
  public.bagyt_platform_qabilet_counselor_results(uuid,integer)
  to authenticated;

commit;
