-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  platform text not null check (platform in ('ios', 'android')),
  referral_source text not null,
  created_at timestamptz not null default now(),
  constraint waitlist_phone_unique unique (phone)
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
create index if not exists waitlist_platform_idx on public.waitlist (platform);

alter table public.waitlist enable row level security;

-- Allow waitlist signups from the browser (anon key). No public read/update/delete.
create policy "Allow public waitlist insert"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (true);
