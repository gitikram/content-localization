-- Master Supabase schema for Localization SaaS
-- Run in Supabase SQL editor to initialize tables, RLS, and triggers

-- Enable required extensions
create extension if not exists pgcrypto;

-- 1) Create user_profiles first (referenced by function and policies)
create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email varchar not null,
  full_name varchar,
  avatar_url text,
  company_name varchar,
  role varchar not null default 'user',
  subscription_tier varchar not null default 'free',
  subscription_status varchar not null default 'inactive',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists user_profiles_email_idx on public.user_profiles(email);

alter table public.user_profiles enable row level security;

-- 2) Helper: admin check based on user_profiles.role (after table exists)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.user_profiles up
    where up.id = auth.uid() and up.role = 'admin'
  );
$$;

-- Policies for user_profiles (drop-if-exists to prevent rerun conflicts)
drop policy if exists "User can view own profile or admin" on public.user_profiles;
create policy "User can view own profile or admin" on public.user_profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "User can update own profile or admin" on public.user_profiles;
create policy "User can update own profile or admin" on public.user_profiles
  for update using (id = auth.uid() or public.is_admin());

-- 3) Projects table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name varchar not null,
  description text,
  platform varchar,
  api_key_encrypted text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists projects_user_idx on public.projects(user_id);
alter table public.projects enable row level security;

drop policy if exists "Owner or admin can select" on public.projects;
create policy "Owner or admin can select" on public.projects
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can insert" on public.projects;
create policy "Owner or admin can insert" on public.projects
  for insert with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can update" on public.projects;
create policy "Owner or admin can update" on public.projects
  for update using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can delete" on public.projects;
create policy "Owner or admin can delete" on public.projects
  for delete using (user_id = auth.uid() or public.is_admin());

-- 4) Subscriptions table
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lemon_squeezy_subscription_id varchar,
  lemon_squeezy_customer_id varchar,
  lemon_squeezy_order_id varchar,
  plan_name varchar not null default 'free',
  plan_price integer,
  billing_cycle varchar,
  status varchar not null default 'inactive',
  started_at timestamp with time zone,
  expires_at timestamp with time zone,
  cancelled_at timestamp with time zone,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists subscriptions_user_idx on public.subscriptions(user_id);
alter table public.subscriptions enable row level security;

drop policy if exists "Owner or admin can select" on public.subscriptions;
create policy "Owner or admin can select" on public.subscriptions
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can insert" on public.subscriptions;
create policy "Owner or admin can insert" on public.subscriptions
  for insert with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can update" on public.subscriptions;
create policy "Owner or admin can update" on public.subscriptions
  for update using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can delete" on public.subscriptions;
create policy "Owner or admin can delete" on public.subscriptions
  for delete using (user_id = auth.uid() or public.is_admin());

-- 5) Localization jobs table
create table if not exists public.localization_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  source_text text not null,
  source_language varchar not null,
  target_languages text not null,
  content_type varchar not null,
  status varchar not null default 'processing',
  results jsonb,
  error_message text,
  tokens_used integer,
  created_at timestamp with time zone default now(),
  completed_at timestamp with time zone
);

create index if not exists localization_jobs_user_idx on public.localization_jobs(user_id);
create index if not exists localization_jobs_project_idx on public.localization_jobs(project_id);
alter table public.localization_jobs enable row level security;

drop policy if exists "Owner or admin can select" on public.localization_jobs;
create policy "Owner or admin can select" on public.localization_jobs
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can insert" on public.localization_jobs;
create policy "Owner or admin can insert" on public.localization_jobs
  for insert with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can update" on public.localization_jobs;
create policy "Owner or admin can update" on public.localization_jobs
  for update using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can delete" on public.localization_jobs;
create policy "Owner or admin can delete" on public.localization_jobs
  for delete using (user_id = auth.uid() or public.is_admin());

-- 6) Usage tracking table
create table if not exists public.usage_tracking (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  localizations_count integer not null default 0,
  tokens_used integer not null default 0,
  api_calls_count integer not null default 0,
  billing_period_start date not null,
  billing_period_end date not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists usage_tracking_user_idx on public.usage_tracking(user_id);
create index if not exists usage_tracking_period_idx on public.usage_tracking(billing_period_start, billing_period_end);
alter table public.usage_tracking enable row level security;

drop policy if exists "Owner or admin can select" on public.usage_tracking;
create policy "Owner or admin can select" on public.usage_tracking
  for select using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can insert" on public.usage_tracking;
create policy "Owner or admin can insert" on public.usage_tracking
  for insert with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can update" on public.usage_tracking;
create policy "Owner or admin can update" on public.usage_tracking
  for update using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Owner or admin can delete" on public.usage_tracking;
create policy "Owner or admin can delete" on public.usage_tracking
  for delete using (user_id = auth.uid() or public.is_admin());

-- 7) Trigger: create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.user_profiles (id, email, full_name, role, subscription_tier, subscription_status)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', null), 'user', 'free', 'inactive')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Grants
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on all tables in schema public to anon;
