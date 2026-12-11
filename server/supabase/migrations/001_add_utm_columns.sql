-- Migration: Add nullable UTM tracking columns to existing public.contact_messages table
-- Run this in the Supabase Dashboard -> SQL Editor if contact_messages already exists.

alter table public.contact_messages
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists utm_term text,
  add column if not exists utm_content text;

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
