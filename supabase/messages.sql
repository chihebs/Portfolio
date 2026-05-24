-- ============================================================
-- MESSAGES DE CONTACT — formulaire public → admin
-- Supabase → SQL Editor → Run
-- ============================================================

create table if not exists public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz default now()
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

-- Visiteurs : envoyer un message (formulaire contact)
drop policy if exists "Anyone can send contact message" on public.contact_messages;
create policy "Anyone can send contact message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Admin connecté : lire les messages
drop policy if exists "Authenticated can read messages" on public.contact_messages;
create policy "Authenticated can read messages"
  on public.contact_messages for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can update messages" on public.contact_messages;
create policy "Authenticated can update messages"
  on public.contact_messages for update
  to authenticated
  using (true);

drop policy if exists "Authenticated can delete messages" on public.contact_messages;
create policy "Authenticated can delete messages"
  on public.contact_messages for delete
  to authenticated
  using (true);
