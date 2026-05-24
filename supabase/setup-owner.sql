-- ============================================================
-- CRÉER LE COMPTE OWNER — Omar Khcharem
-- Supabase → SQL Editor → Run
-- ============================================================
--
-- ⚠️ AVANT D'EXÉCUTER :
-- 1. Remplacez 'VotreMotDePasse123!' par le mot de passe souhaité
-- 2. Exécutez d'abord schema.sql si pas encore fait
--
-- Email owner : omarkhcharem01@gmail.com
-- ============================================================

create extension if not exists "pgcrypto";

do $$
declare
  owner_id uuid := gen_random_uuid();
  owner_email text := 'omarkhcharem01@gmail.com';
  owner_password text := 'Omar2026!';  -- ← CHANGEZ ICI
  owner_name text := 'Omar Khcharem';
begin
  -- Ne pas recréer si l'email existe déjà
  if exists (select 1 from auth.users where email = owner_email) then
    raise notice 'Utilisateur % existe déjà. Connexion possible sur /login', owner_email;
  else
    insert into auth.users (
      id,
      instance_id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at,
      confirmation_token,
      email_change,
      email_change_token_new,
      recovery_token
    ) values (
      owner_id,
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      owner_email,
      crypt(owner_password, gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object(
        'full_name', owner_name,
        'role', 'owner',
        'phone', '+216 97 917 576',
        'location', 'Sfax, Tunisia'
      ),
      now(),
      now(),
      '',
      '',
      '',
      ''
    );

    insert into auth.identities (
      id,
      user_id,
      identity_data,
      provider,
      provider_id,
      last_sign_in_at,
      created_at,
      updated_at
    ) values (
      gen_random_uuid(),
      owner_id,
      jsonb_build_object(
        'sub', owner_id::text,
        'email', owner_email,
        'email_verified', true
      ),
      'email',
      owner_id::text,
      now(),
      now(),
      now()
    );

    raise notice 'Owner créé : % — connectez-vous sur /login', owner_email;
  end if;

  -- Mettre à jour / créer le profil owner
  insert into public.profiles (id, full_name, email, phone, location, role)
  select
    u.id,
    owner_name,
    owner_email,
    '+216 97 917 576',
    'Sfax, Tunisia',
    'owner'
  from auth.users u
  where u.email = owner_email
  on conflict (id) do update set
    full_name = excluded.full_name,
    phone = excluded.phone,
    location = excluded.location,
    role = 'owner',
    updated_at = now();

end $$;

-- Vérification
select
  u.id,
  u.email,
  u.email_confirmed_at,
  p.full_name,
  p.role,
  p.location
from auth.users u
left join public.profiles p on p.id = u.id
where u.email = 'omarkhcharem01@gmail.com';
