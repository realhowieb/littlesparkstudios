-- Little Spark Studios: email sign-ups + public file buckets.
-- Run once in Supabase → SQL Editor. Safe to run again.

-- 1. Subscribers --------------------------------------------------------------
create table if not exists public.subscribers (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  first_name  text,
  source      text not null default 'website',
  created_at  timestamptz not null default now(),
  constraint subscribers_email_format check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' and char_length(email) <= 254),
  constraint subscribers_first_name_len check (first_name is null or char_length(first_name) <= 60),
  constraint subscribers_source_format check (source ~ '^[a-z0-9-]{1,40}$')
);

-- One row per email per form (the sampler, each "Notify Me" list).
-- A repeat sign-up returns error 23505, which the site treats as "welcome back".
create unique index if not exists subscribers_email_source_key
  on public.subscribers (lower(email), source);

create index if not exists subscribers_created_at_idx
  on public.subscribers (created_at desc);

-- 2. Row level security -------------------------------------------------------
-- The website uses the public anon key. It may ADD a subscriber and nothing
-- else: no select, update or delete policies exist, so the list can only be
-- read from the Supabase dashboard or with the service-role key.
alter table public.subscribers enable row level security;

drop policy if exists "Public can subscribe" on public.subscribers;
create policy "Public can subscribe"
  on public.subscribers
  for insert
  to anon, authenticated
  with check (
    email = lower(email)
    and created_at >= now() - interval '1 minute'
  );

revoke all on public.subscribers from anon, authenticated;
grant insert (email, first_name, source) on public.subscribers to anon, authenticated;

-- 3. Storage buckets (public read) -------------------------------------------
--   printables     → sades-world-abc-sampler.pdf
--   book-previews  → cover.png, page-a.png, page-b.png, page-c.png, tracing.png
insert into storage.buckets (id, name, public)
values
  ('printables', 'printables', true),
  ('book-previews', 'book-previews', true)
on conflict (id) do update set public = excluded.public;
-- Public buckets serve files at /storage/v1/object/public/<bucket>/<file>
-- without any policy. Upload files from the dashboard (Storage → bucket → Upload).
