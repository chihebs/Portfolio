# Déployer le portfolio — gratuit et sécurisé

Stack recommandée (gratuite) :

| Service | Rôle | Plan gratuit |
|---------|------|--------------|
| [Vercel](https://vercel.com) | Hébergement Next.js | Hobby (gratuit) |
| [Supabase](https://supabase.com) | Base de données + auth + stockage | Free tier |
| [GitHub](https://github.com) | Code source | Gratuit |

---

## Sécurité — règles importantes

1. **Ne jamais** committer `.env.local` (déjà ignoré par `.gitignore`).
2. Sur Vercel, utilisez **uniquement** la clé **anon** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`), jamais la clé `service_role`.
3. Choisissez un **mot de passe admin fort** (12+ caractères, lettres + chiffres + symboles).
4. Les politiques **RLS** dans Supabase protègent les données : seul un utilisateur connecté peut modifier les projets et lire les messages.
5. Ne partagez pas vos clés Supabase publiquement (screenshots, Discord, etc.).

---

## Étape 1 — Préparer Supabase (une seule fois)

Dans votre projet Supabase → **SQL Editor**, exécutez **dans l’ordre** :

1. `supabase/schema.sql` — projets + profils
2. `supabase/messages.sql` — messages contact
3. `supabase/storage.sql` — upload images/vidéos admin
4. `supabase/setup-owner.sql` — compte admin (changez le mot de passe dans le fichier avant d’exécuter)

Vérifiez aussi :

- **Authentication → Providers → Email** : activé
- **Storage** : bucket `project-media` visible après `storage.sql`

---

## Étape 2 — Pousser le code sur GitHub

Vous avez déjà le dépôt : `https://github.com/chihebs/Portfolio.git`

1. Ouvrez **GitHub Desktop** (ou votre outil Git).
2. Vérifiez que **`.env.local` n’apparaît pas** dans les fichiers à committer.
3. Committez tous les changements du dossier `creative-portfolio`.
4. **Push** vers `origin/master`.

---

## Étape 3 — Déployer sur Vercel (gratuit)

1. Allez sur [vercel.com](https://vercel.com) → connectez-vous avec **GitHub**.
2. **Add New… → Project** → importez le dépôt **Portfolio**.
3. **Paramètre crucial** :

   | Champ | Valeur |
   |-------|--------|
   | **Root Directory** | `creative-portfolio` |
   | Framework | Next.js (détecté auto) |
   | Build Command | `npm run build` |
   | Output | (défaut Next.js) |

4. **Environment Variables** — ajoutez :

   | Nom | Valeur |
   |-----|--------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://VOTRE-ID.supabase.co` (sans `/rest/v1`) |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé **anon public** (Supabase → Settings → API) |
   | `NEXT_PUBLIC_SITE_URL` | `https://VOTRE-SITE.vercel.app` (URL finale Vercel) |

   Copiez les valeurs depuis votre `.env.local` local, en adaptant `SITE_URL` pour la production.

5. Cliquez **Deploy** et attendez la fin du build (2–5 min).

6. Votre site sera disponible sur une URL du type :  
   `https://portfolio-xxxxx.vercel.app`

---

## Étape 4 — Configurer Supabase pour la production

Après le premier déploiement Vercel, notez l’URL exacte (ex. `https://portfolio-omar.vercel.app`).

Dans **Supabase → Authentication → URL Configuration** :

| Champ | Valeur |
|-------|--------|
| **Site URL** | `https://VOTRE-SITE.vercel.app` |
| **Redirect URLs** | `https://VOTRE-SITE.vercel.app/**` |

Ajoutez aussi en redirect si vous testez en local :

```
http://localhost:3000/**
```

Sauvegardez. Sans cela, la connexion `/login` peut échouer en production.

Mettez à jour sur **Vercel → Settings → Environment Variables** :

```
NEXT_PUBLIC_SITE_URL=https://VOTRE-SITE.vercel.app
```

Puis **Redeploy** (Deployments → … → Redeploy).

---

## Étape 5 — Tests après déploiement

- [ ] Page d’accueil et portfolio s’affichent
- [ ] Formulaire **Contact** envoie un message → visible dans **/admin**
- [ ] **/login** avec `omarkhcharem01@gmail.com` fonctionne
- [ ] **/admin** : ajout / modification / suppression de projet
- [ ] Upload image depuis le téléphone (admin)
- [ ] Liens footer (Facebook, Instagram, LinkedIn)

---

## Domaine personnalisé (optionnel, toujours gratuit sur Vercel Hobby)

1. Vercel → **Project → Settings → Domains**
2. Ajoutez votre domaine (ex. `omarkhcharem.com`)
3. Suivez les instructions DNS chez votre registrar
4. Mettez à jour `NEXT_PUBLIC_SITE_URL` et les **Redirect URLs** Supabase avec le nouveau domaine

---

## Mises à jour futures

Chaque **push** sur `master` redéploie automatiquement le site sur Vercel.

```bash
# En local, avant de push :
cd creative-portfolio
npm run build   # vérifier que le build passe
```

---

## Dépannage

| Problème | Solution |
|----------|----------|
| Build Vercel échoue | Vérifier **Root Directory** = `creative-portfolio` |
| Portfolio vide en prod | Vérifier les variables d’env sur Vercel + tables SQL exécutées |
| Login ne marche pas | Redirect URLs + Site URL dans Supabase Auth |
| Images Supabase cassées | Exécuter `storage.sql` ; bucket `project-media` public en lecture |
| Message contact erreur | Exécuter `messages.sql` |
| `.env.local` sur GitHub | **Révoquez** la clé anon dans Supabase → régénérez → mettez à jour Vercel |

---

## Coût

- **Vercel Hobby** : 0 € pour un portfolio personnel
- **Supabase Free** : 0 € (limites généreuses pour un portfolio)
- **GitHub** : 0 €

Aucune carte bancaire obligatoire pour commencer sur Vercel et Supabase (selon leur offre actuelle).
