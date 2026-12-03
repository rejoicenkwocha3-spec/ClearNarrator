-- Run this once in the Supabase SQL editor for your project.
create table if not exists public.cn_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, company text, created_at timestamptz default now()
);
create table if not exists public.cn_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, script text not null, voice_id text not null,
  pace numeric default 1, status text default 'draft' check (status in ('draft','in_review','approved')),
  version int default 1, created_at timestamptz default now(), updated_at timestamptz default now()
);
create table if not exists public.cn_pronunciations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  word text not null, respelling text not null, created_at timestamptz default now()
);
create table if not exists public.cn_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  minutes numeric not null, project_id uuid, created_at timestamptz default now()
);
-- Written only by an admin / verified payment webhook (service role). Users can read their own row.
create table if not exists public.cn_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free', status text not null default 'active', updated_at timestamptz default now()
);
alter table public.cn_profiles enable row level security;
alter table public.cn_projects enable row level security;
alter table public.cn_pronunciations enable row level security;
alter table public.cn_usage_events enable row level security;
alter table public.cn_subscriptions enable row level security;
create policy "cn own profile" on public.cn_profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "cn own projects" on public.cn_projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cn own pronunciations" on public.cn_pronunciations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cn own usage read" on public.cn_usage_events for select using (auth.uid() = user_id);
create policy "cn own usage insert" on public.cn_usage_events for insert with check (auth.uid() = user_id);
create policy "cn own subscription read" on public.cn_subscriptions for select using (auth.uid() = user_id);
create or replace function public.cn_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.cn_profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  insert into public.cn_subscriptions (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists cn_on_auth_user_created on auth.users;
create trigger cn_on_auth_user_created after insert on auth.users for each row execute function public.cn_handle_new_user();
