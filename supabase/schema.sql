-- Worku PLC Website CMS, Lead Inbox & Media Storage Schema
-- Run this entire script once in your Supabase Dashboard -> SQL Editor.
-- Also recommended in Supabase Auth -> Providers -> Email:
--   Disable "Allow new users to sign up", then add your admin account under Auth -> Users.

-- 1. Single-row site content store (pages, projects, services, contacts, company profile)
create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admins can insert site content" on public.site_content;
create policy "Authenticated admins can insert site content"
  on public.site_content
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admins can update site content" on public.site_content;
create policy "Authenticated admins can update site content"
  on public.site_content
  for update
  to authenticated
  using (true)
  with check (true);

-- 2. Quote & Site Survey Inquiries (Lead CRM Inbox)
create table if not exists public.lead_inquiries (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  organization text not null default '',
  phone text not null,
  email text not null default '',
  service text not null,
  location text not null default '',
  capacity_or_depth text not null default '',
  notes text not null default '',
  status text not null default 'New',
  internal_notes text not null default '',
  source text not null default 'Website Form',
  email_relay_status text
);

alter table public.lead_inquiries enable row level security;

-- Public visitors can submit quote requests from /contact without signing in
drop policy if exists "Public visitors can submit inquiries" on public.lead_inquiries;
create policy "Public visitors can submit inquiries"
  on public.lead_inquiries
  for insert
  to anon, authenticated
  with check (true);

-- Only signed-in admins can read, update, or delete inquiries
drop policy if exists "Admins can view inquiries" on public.lead_inquiries;
create policy "Admins can view inquiries"
  on public.lead_inquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Admins can update inquiries" on public.lead_inquiries;
create policy "Admins can update inquiries"
  on public.lead_inquiries
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can delete inquiries" on public.lead_inquiries;
create policy "Admins can delete inquiries"
  on public.lead_inquiries
  for delete
  to authenticated
  using (true);

-- 3. Public Media Bucket for uploaded Project, Home, Service, CTA & Licence images
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'site-media');

drop policy if exists "Admins can update site media" on storage.objects;
create policy "Admins can update site media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'site-media')
  with check (bucket_id = 'site-media');

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'site-media');
