# The Last Words: Generations Exchange
### Parsi and Zoroastrian Cultural Heritage Archive

> **Created by:** Theia Ginwalla  
> **Site Admin:** Theia Ginwalla  
> **Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Supabase PostgreSQL, Supabase Storage, Supabase Auth

---

## 1. Project Overview

**The Last Words: Generations Exchange** is a digital cultural heritage and oral-history archive dedicated to preserving Zoroastrian beliefs, Parsi migration history, customs and traditions, and genuine family memories across generations.

### Design System
- **Colour Palette:**
  - Beige: `#F5E9D7`
  - Darker Beige: `#E8D5B5`
  - Flame Orange: `#E8731A`
  - Deep Red: `#A62B1F`
  - Gold: `#C9A227`
  - Dark Grey: `#1E1E1E`
  - Dark Overlay: `#2A2A2A`
- **Typography:**
  - Headings (`h1` to `h3`): **EB Garamond** (weight 500)
  - Subheadings (`h4` to `h6`, taglines, card subtitles): **Oswald** (weight 400)
  - Body text: **Inter**

---

## 2. Website Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Homepage: Full-screen migration video hero, What is Zoroastrianism, Zoroastrian beliefs, Origin of the term Parsi, Traditions, Community stories, Word game, Share Your Story, About the Creator |
| `/zoroastrianism` | Overview of Zoroastrianism and all independent belief/topic pages |
| `/zoroastrianism/[slug]` | Dedicated page per belief or topic (`ahura-mazda`, `zarathustra`, `good-thoughts-words-deeds`, `cosmic-truth`, `sacred-fire`, `avesta-scriptures`, `sanctity-of-nature`, `faravahar-symbolism`) |
| `/journey` | The Parsi Journey: historical context, *Qissa-i Sanjan* vs archaeological findings, interactive antique-parchment migration map |
| `/traditions` | Searchable, filterable archive of Parsi customs and traditions |
| `/traditions/[slug]` | Dedicated detail page for each tradition with related traditions and stories |
| `/stories` | Public archive of consented, administrator-approved community stories |
| `/stories/[slug]` | Individual story page with media, audio/video support, and linked traditions |
| `/game` | Four-letter Word Ladder game ending in **FIRE** with server-side validation and single-word hints |
| `/share-story` | Public submission form saving privately to `story_submissions` and `private-submissions` storage |
| `/privacy` | Draft privacy policy and submission consent notice |
| `/about` | Project purpose, ethical preservation commitments, and creator profile |
| `/admin/login` | Administrator sign-in via Supabase Authentication + `admin_users` role check |
| `/admin/dashboard` | Live metrics and moderation overview |
| `/admin/submissions` | Review, inspect, approve, reject, archive, or publish visitor submissions |
| `/admin/stories` | Create, edit, feature, publish, or archive community stories and upload images |
| `/admin/traditions` | Manage traditions and upload tradition photographs |
| `/admin/topics` | Manage Zoroastrianism beliefs and educational topic pages |
| `/admin/puzzles` | Add and manage server-verified Word Ladder puzzles |

---

## 3. Local Setup (Windows and macOS)

1. Install **Node.js (v18.18+ / v20+)** and **Git**.
2. Clone the repository and enter the directory:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Last-Words-Project.git
   cd Last-Words-Project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local` and supply your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only, never expose publicly)
   - `NEXT_PUBLIC_SITE_URL`
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open `http://localhost:3000`.

---

## 4. Supabase Database, Storage, and Admin Setup

1. Detailed schema reference: [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md)
2. Supabase setup and administrator role assignment: [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md)
3. Migrations folder: `supabase/migrations/` (run `04`, `05`, `06`, `07`, then `supabase/seed.sql`).
4. Storage buckets:
   - `public-heritage-media` (public reads, admin-only writes)
   - `private-submissions` (private bucket for pending visitor uploads)
5. To grant **Theia Ginwalla** admin access:
   - Create her user in **Supabase Dashboard → Authentication → Users**.
   - Insert her user UUID into `public.admin_users` with `role = 'admin'`.

---

## 5. Verification Before Deployment

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Deploy smoothly on **Vercel** by importing the GitHub repository and setting `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings → Environment Variables.
