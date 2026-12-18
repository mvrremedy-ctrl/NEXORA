-- NEXORA application portal
-- Run this script in Supabase Dashboard → SQL Editor.
-- Applicants can submit and read only their own applications.
-- Never put the Supabase service-role key in website code.

create table if not exists public.nexora_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null check (char_length(full_name) between 1 and 100),
  country text not null check (char_length(country) between 1 and 80),
  application_type text not null check (application_type in ('member','developer','team','leadership','partner')),
  area_of_interest text,
  skills text,
  portfolio_url text,
  motivation text not null check (char_length(motivation) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending','under_review','accepted','declined')),
  admin_notes text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.nexora_applications enable row level security;

drop policy if exists "Applicants can submit their own applications" on public.nexora_applications;
create policy "Applicants can submit their own applications"
on public.nexora_applications for insert to authenticated
with check (auth.uid() = user_id and status = 'pending' and admin_notes is null and reviewed_at is null);

drop policy if exists "Applicants can read their own applications" on public.nexora_applications;
create policy "Applicants can read their own applications"
on public.nexora_applications for select to authenticated
using (auth.uid() = user_id);

-- No applicant update/delete policy is created. Status changes and admin notes
-- must be performed only through a trusted administrator workflow.
grant insert, select on public.nexora_applications to authenticated;
revoke update, delete on public.nexora_applications from anon, authenticated;
