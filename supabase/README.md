# Supabase Database and Storage Guide

This directory contains all PostgreSQL migrations and seed scripts for **The Last Words: Generations Exchange**.

## Migration Execution Order

Run the SQL scripts in numerical order (every script is idempotent and non-destructive):

1. `migrations/04_archive_expansion_schema.sql` — Creates all 10 tables (`admin_users`, `educational_topics`, `categories`, `traditions`, `stories`, `story_traditions`, `story_media`, `story_submissions`, `game_puzzles`, `game_puzzle_solutions`), foreign keys, indexes, and `updated_at` triggers.
2. `migrations/05_security_rls_policies.sql` — Creates `public.is_admin()` and enables Row Level Security across every table.
3. `migrations/06_storage_buckets_and_policies.sql` — Creates `public-heritage-media` (public approved assets) and `private-submissions` (private visitor uploads) with file size/MIME limits and access policies.
4. `migrations/07_role_grants.sql` — Applies explicit least-privilege grants for `anon` and `authenticated` roles.
5. `seed.sql` — Inserts initial categories, researched educational topics, traditions, and validated word-ladder puzzles.

*(Legacy reference scripts `01_initial_schema.sql`, `02_rls_policies.sql`, and `03_storage.sql` are preserved for audit history; migrations `04`–`07` reconcile and supersede them safely).*

## Assigning Site Admin Access (Theia Ginwalla)

1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create user**.
2. Create Theia Ginwalla's account with her chosen email and strong password (do not share credentials in source control).
3. Copy her newly generated user `id` (UUID).
4. In **SQL Editor**, run:
   ```sql
   INSERT INTO public.admin_users (user_id, email, display_name, role)
   VALUES ('PASTE_USER_UUID_HERE', 'theia-chosen-email@example.com', 'Theia Ginwalla', 'admin')
   ON CONFLICT (user_id) DO UPDATE SET role = 'admin', display_name = 'Theia Ginwalla';
   ```
5. She can then sign in at `/admin/login` with full CMS, submission moderation, puzzle, and media management access.
