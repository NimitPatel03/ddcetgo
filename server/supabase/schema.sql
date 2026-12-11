-- DDCET GO Supabase Schema
-- Updated: 2026-12-11 (documented GitHub website upload & manual deployment steps in README.md; schema & RLS unchanged)
-- Run this script in the Supabase Dashboard -> SQL Editor for fresh setups.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "anon can insert contact messages" on public.contact_messages;
create policy "anon can insert contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(name) between 1 and 100
    and char_length(email) between 3 and 254
    and char_length(message) between 1 and 2000
    and (utm_source is null or char_length(utm_source) <= 200)
    and (utm_medium is null or char_length(utm_medium) <= 200)
    and (utm_campaign is null or char_length(utm_campaign) <= 200)
    and (utm_term is null or char_length(utm_term) <= 200)
    and (utm_content is null or char_length(utm_content) <= 200)
  );

-- No select, update, or delete policies: nobody can read messages through
-- the API. Read them directly in the Supabase Dashboard (Table Editor).
