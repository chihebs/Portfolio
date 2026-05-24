# Creative Portfolio

A premium cinematic creative agency portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, and Supabase.

## Quick Start

```bash
cd creative-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL in `supabase/schema.sql` in the SQL Editor
3. Enable Email auth in Authentication → Providers
4. Create an admin user in Authentication → Users
5. Add your URL and anon key to `.env.local`

## Adding Projects

**Via Admin Dashboard:**
1. Go to `/login` and sign in with your Supabase user
2. Open `/admin`
3. Use the form to add, edit, or delete projects

**Via Supabase:**
Insert rows directly into the `projects` table.

## Deploy to Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables in Project Settings
4. Deploy

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion & GSAP
- Lenis Smooth Scroll
- Supabase
- Shadcn UI
- React Hook Form + Zod
