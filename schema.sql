-- ByggOffert Database Schema
-- Run this in your Supabase SQL editor

create table if not exists quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  created_at timestamp with time zone default now(),
  status text default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected')),
  quote_number text not null,
  customer_name text,
  customer_email text,
  customer_address text,
  customer_personnummer text,
  company_name text,
  company_orgnr text,
  company_address text,
  company_phone text,
  company_email text,
  job_description text,
  job_type text,
  area_sqm numeric,
  region text,
  rot_enabled boolean default true,
  quote_data jsonb,
  total_excl_moms numeric,
  total_incl_moms numeric,
  rot_deduction numeric,
  total_after_rot numeric
);

-- Enable Row Level Security
alter table quotes enable row level security;

-- Policy: users can only see their own quotes
create policy "Users can view own quotes" on quotes
  for select using (auth.uid() = user_id);

create policy "Users can insert own quotes" on quotes
  for insert with check (auth.uid() = user_id);

create policy "Users can update own quotes" on quotes
  for update using (auth.uid() = user_id);

create policy "Users can delete own quotes" on quotes
  for delete using (auth.uid() = user_id);

-- Index for faster lookups
create index idx_quotes_user_id on quotes(user_id);
create index idx_quotes_created_at on quotes(created_at desc);
