# Configuration Supabase — Omar Khcharem

## Étape 1 — Créer le projet Supabase

1. Allez sur [supabase.com](https://supabase.com) → **New Project**
2. Copiez **Project URL** et **anon public key**
3. Créez `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Étape 2 — Créer les tables

Dans **Supabase → SQL Editor**, exécutez **dans l’ordre** :

```
supabase/schema.sql
supabase/messages.sql
supabase/storage.sql
```

Cela crée :
- `projects` — portfolio (lecture publique, écriture si connecté)
- `profiles` — profil owner/admin
- `contact_messages` — messages du formulaire contact
- bucket `project-media` — upload images/vidéos depuis l’admin

## Étape 3 — Créer le compte owner

### Option A — SQL (recommandé pour vous)

1. Ouvrez `supabase/setup-owner.sql`
2. **Changez le mot de passe** : `VotreMotDePasse123!`
3. Exécutez le script dans **SQL Editor**

Compte créé :
| Champ | Valeur |
|-------|--------|
| Email | `omarkhcharem01@gmail.com` |
| Rôle | `owner` |
| Nom | Omar Khcharem |

### Option B — Interface Supabase (plus simple)

1. **Authentication → Users → Add user**
2. Email : `omarkhcharem01@gmail.com`
3. Password : votre mot de passe
4. ✅ Auto Confirm User
5. User Metadata (JSON) :
```json
{
  "full_name": "Omar Khcharem",
  "role": "owner"
}
```

Le profil se crée automatiquement via le trigger.

## Étape 4 — Se connecter au site

1. `npm run dev`
2. Allez sur **http://localhost:3000/login**
3. Connectez-vous avec l'email et le mot de passe
4. Gérez vos projets sur **http://localhost:3000/admin**

## Activer Email Auth

**Authentication → Providers → Email** → activé ✅

## Résumé des tables

| Table | Usage |
|-------|-------|
| `auth.users` | Connexion `/login` (géré par Supabase) |
| `public.profiles` | Infos owner (nom, rôle, téléphone) |
| `public.projects` | Portfolio affiché sur le site |
| `public.contact_messages` | Messages reçus via le formulaire contact |

Les projets ajoutés dans `/admin` sont **fetchés depuis Supabase** sur l'accueil et `/portfolio`.

## Déploiement en production

Voir le guide complet : **`DEPLOY.md`** (Vercel + variables d’environnement + URLs Supabase Auth).
