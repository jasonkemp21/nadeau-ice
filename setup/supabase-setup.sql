-- Nadeau's Ice Sculptures concept: website requests and the staff inbox at /admin
-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- It creates the table the website's forms write to, and the rules for who can read it.
--
-- One Supabase project can hold the requests for several sites. Each row carries a "site" name,
-- and each staff email is allowed to read one site. The same file works for another site:
-- change 'nadeau-ice' below and in that site's config.js.

-- 1. Who counts as staff, and for which site. Change or add staff emails here.
create table if not exists public.site_staff (
  site text not null check (char_length(site) between 1 and 60),
  email text not null check (char_length(email) between 3 and 320),
  primary key (site, email)
);
alter table public.site_staff enable row level security;  -- no policies: only you, in the dashboard, can see or change this list

insert into public.site_staff (site, email) values
  ('nadeau-ice', 'staff@example.com')        -- CHANGE THIS to the real staff email before you run it
on conflict do nothing;

-- true when the signed-in user's email is on the staff list for that site
create or replace function public.is_site_staff(target_site text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.site_staff
    where site = target_site
      and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke execute on function public.is_site_staff(text) from public, anon;
grant execute on function public.is_site_staff(text) to authenticated;

-- 2. The requests the website sends
create table if not exists public.site_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  site text not null check (char_length(site) between 1 and 60),
  kind text not null check (char_length(kind) between 1 and 40),      -- 'quote', 'dryice' or 'icehouse' on this site
  name text not null check (char_length(name) between 1 and 200),
  email text check (email is null or (char_length(email) between 3 and 320 and email like '%@%')),
  phone text check (phone is null or char_length(phone) <= 40),
  message text check (message is null or char_length(message) <= 4000),
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) <= 6000),
  status text not null default 'new' check (status in ('new', 'working', 'done', 'archived')),
  staff_notes text check (staff_notes is null or char_length(staff_notes) <= 4000),
  updated_at timestamptz
);
create index if not exists site_requests_site_created_idx on public.site_requests (site, created_at desc);

alter table public.site_requests enable row level security;

-- Anyone visiting the website can send a request, but only as a new one. They cannot read anything back.
drop policy if exists "website can send" on public.site_requests;
create policy "website can send" on public.site_requests
  for insert to anon, authenticated
  with check (status = 'new' and staff_notes is null and updated_at is null);

-- Only that site's staff can read its requests.
drop policy if exists "staff can read" on public.site_requests;
create policy "staff can read" on public.site_requests
  for select to authenticated
  using (public.is_site_staff(site));

-- Only that site's staff can change the status and the staff notes.
drop policy if exists "staff can update" on public.site_requests;
create policy "staff can update" on public.site_requests
  for update to authenticated
  using (public.is_site_staff(site))
  with check (public.is_site_staff(site));

-- Nobody deletes from the website or the admin page. Staff archive instead.
-- Delete old rows in the dashboard if you need to.

-- The website only ever inserts. The admin page reads, and updates three columns.
revoke all on public.site_requests from anon, authenticated;
grant insert on public.site_requests to anon;
grant select, insert on public.site_requests to authenticated;
grant update (status, staff_notes, updated_at) on public.site_requests to authenticated;
