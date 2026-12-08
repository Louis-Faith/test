create extension if not exists pgcrypto;
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(), full_name text not null, email text not null,
  phone text, attendance text not null check (attendance in ('yes','no')),
  guest_count integer not null default 1 check (guest_count between 1 and 10), notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(), name text not null, message text not null,
  approved boolean not null default false, created_at timestamptz not null default now()
);
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;
create policy "Guests can submit RSVP" on public.rsvps for insert to anon, authenticated with check (true);
create policy "Guests can submit wishes for review" on public.wishes for insert to anon, authenticated with check (char_length(name) between 1 and 80 and char_length(message) between 1 and 500);
create policy "Guests can read approved wishes" on public.wishes for select to anon, authenticated using (approved = true);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('guest-photos','guest-photos',true,10485760,array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;
create policy "Guests can upload wedding photos" on storage.objects for insert to anon, authenticated with check (bucket_id = 'guest-photos');
create policy "Anyone can view wedding photos" on storage.objects for select to anon, authenticated using (bucket_id = 'guest-photos');
