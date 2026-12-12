-- DEMO ONLY. Apply to a fresh Supabase project after review. No real student data.
begin;
create table public.profiles(id uuid primary key references auth.users(id), role text not null default 'adult' check(role in ('student','adult','counselor','admin','editor')), display_name text not null check(char_length(btrim(display_name)) between 1 and 100), created_at timestamptz default now());
create table public.schools(id uuid primary key default gen_random_uuid(), name text not null);
create table public.memberships(student_id uuid primary key references public.profiles(id), counselor_id uuid not null references public.profiles(id), school_id uuid references public.schools(id), class_name text);
create table public.codes(id uuid primary key default gen_random_uuid(), token_hash bytea unique not null, issued_by uuid not null references public.profiles(id), issued_at timestamptz not null default now(), school_id uuid references public.schools(id), counselor_id uuid references public.profiles(id), module text not null check(module in ('core','qabilet')), expires_at timestamptz not null, redeemed_by uuid references public.profiles(id), redeemed_at timestamptz, revoked_at timestamptz, check((redeemed_by is null)=(redeemed_at is null)));
create table public.attempts(id uuid primary key default gen_random_uuid(), code_id uuid not null references public.codes(id), user_id uuid not null references public.profiles(id), version text not null, created_at timestamptz not null default now(), completed_at timestamptz);
create table public.answers(attempt_id uuid references public.attempts(id), item_no integer check(item_no between 1 and 210), choice smallint not null check(choice between 0 and 5), primary key(attempt_id,item_no));
create table public.results(attempt_id uuid primary key references public.attempts(id), report jsonb not null, algorithm_version text not null, created_at timestamptz default now());
alter table public.profiles enable row level security;
alter table public.schools enable row level security;
alter table public.memberships enable row level security;
alter table public.codes enable row level security;
alter table public.attempts enable row level security;
alter table public.answers enable row level security;
alter table public.results enable row level security;
revoke all on public.profiles,public.schools,public.memberships,public.codes,public.attempts,public.answers,public.results from anon,authenticated;
grant select on public.profiles,public.memberships,public.attempts,public.answers,public.results to authenticated;
create policy own_profile on public.profiles for select to authenticated using(id=auth.uid());
create policy own_membership on public.memberships for select to authenticated using(student_id=auth.uid() or counselor_id=auth.uid());
create policy own_attempt on public.attempts for select to authenticated using(user_id=auth.uid());
create policy own_answers on public.answers for select to authenticated using(exists(select 1 from public.attempts a where a.id=attempt_id and a.user_id=auth.uid()));
create policy own_results on public.results for select to authenticated using(exists(select 1 from public.attempts a where a.id=attempt_id and a.user_id=auth.uid()));
-- Mutations are available through narrowly scoped RPCs in the next migration.
commit;
