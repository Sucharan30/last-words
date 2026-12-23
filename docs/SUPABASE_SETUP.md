# Supabase Setup & Configuration Guide

## 1. Environment Variables

Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SUPABASE_URL` — Project API URL from **Supabase Dashboard → Settings → API**.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Public `anon` key from **Settings → API**.
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only `service_role` secret key (never expose in browser components or commit to Git).
- `NEXT_PUBLIC_SITE_URL` — Application base URL (`http://localhost:3000` locally, or production Vercel URL).

## 2. Authentication & Administrator Authorisation

Admin routes (`/admin/*` and `/api/admin/*`) authenticate via Supabase Auth (`@supabase/ssr`) and verify membership in `public.admin_users`.
- Ordinary visitors and non-admin authenticated users cannot access admin endpoints or dashboards.
- To create Theia Ginwalla's admin account:
  1. Open **Authentication → Users → Create user** in the Supabase Dashboard.
  2. Enter Theia's chosen email and password and enable **Auto Confirm User**.
  3. Copy her User UUID and register it in `public.admin_users`:
     ```sql
     INSERT INTO public.admin_users (user_id, email, display_name, role)
     VALUES ('<USER_UUID>', '<EMAIL>', 'Theia Ginwalla', 'admin')
     ON CONFLICT (user_id) DO UPDATE SET role = 'admin', display_name = 'Theia Ginwalla';
     ```

## 3. Storage Configuration

Two buckets are configured by `supabase/migrations/06_storage_buckets_and_policies.sql`:
- `public-heritage-media` (public reads, admin-only writes).
- `private-submissions` (private bucket; visitor uploads go through server-side `/api/submissions` validation; only admins generate signed review URLs).

## 4. Security Verification

- RLS is enabled on all 10 tables in `public`.
- Public REST queries to `story_submissions`, `game_puzzle_solutions`, and `admin_users` are denied (`401` / `42501`).
- Inserting into `story_submissions` with any status other than `'pending'` or without `consent_given = true` is rejected at the database layer.
