-- ============================================================
-- STORAGE — Upload photos/vidéos depuis l'admin
-- Exécuter dans Supabase → SQL Editor
-- ============================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-media',
  'project-media',
  true,
  104857600,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ]
)
on conflict (id) do update set
  public = true,
  file_size_limit = 104857600;

drop policy if exists "Public read project media" on storage.objects;
create policy "Public read project media"
  on storage.objects for select
  using (bucket_id = 'project-media');

drop policy if exists "Auth upload project media" on storage.objects;
create policy "Auth upload project media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-media');

drop policy if exists "Auth update project media" on storage.objects;
create policy "Auth update project media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-media');

drop policy if exists "Auth delete project media" on storage.objects;
create policy "Auth delete project media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-media');
