# Brikks JSS3 Ultimate Edition

Brikks — Learn Smarter. Score Higher. Build Brighter.

This repository contains the scaffold for Brikks JSS3 Ultimate Edition — a Next.js + TypeScript web app with Supabase backend designed for CBT practice, AI tutoring, analytics and gamification.

Quick start (development):

1. Copy .env.example to .env.local and fill values (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, OPENAI_API_KEY optional)
2. npm install
3. npm run dev

Seeding the database (requires SUPABASE_SERVICE_ROLE):

1. Set SUPABASE_SERVICE_ROLE in your environment (do NOT commit it).
2. npm run seed

Deployment:
- Host frontend on Vercel.
- Supabase for Postgres + Auth + Storage.
- Set environment variables in Vercel and Supabase.

Admin seed account: maduikebarthlomew45@gmail.com (password must be set via Supabase or by running the seed with proper service key)

License: MIT
