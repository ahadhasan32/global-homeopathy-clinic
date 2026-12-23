-- Blog posts, written from the admin page. Safe to run more than once.
-- Only the server (service-role key) reads and writes the table; images are public.

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null check (char_length(title) between 3 and 200),
  body         text not null check (char_length(body) between 1 and 60000),
  image_path   text,
  image_url    text,
  image_w      integer,
  image_h      integer,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists posts_public_idx on public.posts (created_at desc) where published;

alter table public.posts enable row level security;
-- No policies on purpose: anon/authenticated users cannot read or write directly.
revoke all on table public.posts from anon, authenticated;
grant select, insert, update, delete on table public.posts to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('blog', 'blog', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
  on conflict (id) do nothing;
