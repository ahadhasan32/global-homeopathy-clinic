-- Bookings for Global Homeopathic Clinic.
-- Only the server (service-role key) reads and writes this table; the public has no access.

create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id               uuid primary key default gen_random_uuid(),
  ref              text not null unique,
  created_at       timestamptz not null default now(),

  service          text not null check (service in ('chamber', 'tele')),
  chamber          text check (chamber in ('dhaka', 'kushtia', 'daulatpur')),
  appointment_date date,
  location         text check (location in ('bd', 'abroad')),

  patient_name     text not null check (char_length(patient_name) between 2 and 120),
  phone            text not null check (char_length(phone) between 8 and 20),
  age              text check (char_length(age) <= 10),
  problem          text check (char_length(problem) <= 1000),
  lang             text not null default 'bn' check (lang in ('bn', 'en')),

  payment_method   text not null check (payment_method in ('send', 'bkash', 'card', 'chamber')),
  trx_id           text check (char_length(trx_id) <= 20),
  amount           integer not null default 0,
  payment_status   text not null default 'pending' check (payment_status in ('pending', 'verified', 'failed', 'not_required')),

  status           text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  confirmed_date   date,
  confirmed_time   text,
  admin_note       text,

  sms_log          jsonb not null default '[]'::jsonb,
  reminder_sent_at timestamptz,

  constraint chamber_needs_date check (service <> 'chamber' or (chamber is not null and appointment_date is not null))
);

create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists bookings_reminder_idx on public.bookings (confirmed_date) where status = 'confirmed' and reminder_sent_at is null;
create unique index if not exists bookings_trx_unique on public.bookings (trx_id) where trx_id is not null;

alter table public.bookings enable row level security;
-- No policies on purpose: anon/authenticated users cannot read or write.
-- The Next.js server uses the service-role key, which bypasses RLS.

-- Newer Supabase projects don't grant table access to API roles automatically.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.bookings to service_role;
