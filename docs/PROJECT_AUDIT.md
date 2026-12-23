# Project Audit: The Last Words – Generations Exchange

**Audit Date:** 2026-12-22  
**Auditor:** Engineering & Database Review  
**Scope:** Complete inspection of local workspace files, frontend routes, backend services, environment configuration, and live Supabase project state.

---

## 1. Existing Technology Stack

- **Framework:** Next.js `14.2.20` (App Router)
- **Language:** TypeScript `^5.6.3` (`strict: true`)
- **UI Library:** React `18.3.1`, Lucide React `^0.460.0`
- **Styling:** Tailwind CSS `^3.4.15` + PostCSS + `clsx` + `tailwind-merge`
- **Animation & Effects:** Framer Motion `^11.11.17`, `canvas-confetti` `^1.9.4`
- **Backend & Auth SDKs:** `@supabase/supabase-js` `^2.46.1`, `@supabase/ssr` `^0.5.2`

---

## 2. Existing Project Structure

- `app/` — App Router pages, root layout (`layout.tsx`), global CSS (`globals.css`), and route segments (`/about`, `/game`, `/journey`, `/share-story`, `/stories`, `/stories/[slug]`, `/traditions`, `/traditions/[slug]`, `/zoroastrianism`, `/admin/*`).
- `components/` — UI modules grouped under `admin/`, `forms/`, `game/`, `home/`, `journey/`, and `layout/`.
- `lib/` — Data modules (`lib/data/*`), service facade (`lib/services/contentService.ts`), Supabase clients (`lib/supabase/client.ts`, `server.ts`), and utility helpers (`lib/utils/cn.ts`).
- `supabase/` — SQL migration files (`01_initial_schema.sql`, `02_rls_policies.sql`, `03_storage.sql`), `seed.sql`, and `complete_setup.sql`.
- `types/` — TypeScript interfaces (`types/index.ts`).
- `public/` — Static assets (`images/scope-diagram.png`, `videos/README.txt`).
- Root configs & docs: `.env.example`, `.env.local`, `.gitignore`, `next.config.mjs`, `tailwind.config.ts`, `tsconfig.json`, `README.md`, `PROJECT_TECHNICAL_GUIDE.md`.

---

## 3. Existing Frontend Routes & Components

### Public Routes
| Route | File | Current State |
|---|---|---|
| `/` | `app/page.tsx` | Renders 9 sections (`HeroSection`, `IntroZoroastrianism`, `BeliefsCards`, `JourneyPreview`, `TraditionsCarousel`, `CommunityStoriesSection`, `DailyGameSection`, `ShareStoryCTA`, `AboutCreatorSection`). |
| `/zoroastrianism` | `app/zoroastrianism/page.tsx` | Single monolithic page. Belief cards link to `#anchor` hashes that do not exist on `/zoroastrianism`. No independent belief routes. |
| `/journey` | `app/journey/page.tsx` | Renders historiographical note, `InteractiveMigrationMap`, Jadi Rana five conditions, and notable Parsi figures. |
| `/traditions` | `app/traditions/page.tsx` | Client-side archive reading directly from static `sampleTraditions` instead of Supabase. |
| `/traditions/[slug]` | `app/traditions/[slug]/page.tsx` | Statically generated from `sampleTraditions` and `sampleStories`; not connected to Supabase. |
| `/stories` | `app/stories/page.tsx` | Client-side archive reading directly from static `sampleStories` (contains invented elder names/stories) instead of Supabase. |
| `/stories/[slug]` | `app/stories/[slug]/page.tsx` | Statically generated from `sampleStories` instead of Supabase. |
| `/game` | `app/game/page.tsx` | Renders `WordLadderGame` with client-only preset puzzles and exposed `hint` strings containing full answer chains. |
| `/share-story` | `app/share-story/page.tsx` | Renders `StorySubmissionForm`; converts selected image to base64 data URL rather than uploading to Supabase Storage. |
| `/about` | `app/about/page.tsx` | Static page detailing project mission, creator, mentor, and ethics. |

### Admin Routes
| Route | File | Current State |
|---|---|---|
| `/admin/login` | `app/admin/login/page.tsx` | Supports Supabase email/password sign-in, plus an insecure client-side demo bypass button. |
| `/admin/dashboard` | `app/admin/dashboard/page.tsx` | No server/auth guard; reads counts from static `sampleStories`/`sampleTraditions` and `contentService.getAdminSubmissions()`. |
| `/admin/submissions` | `app/admin/submissions/page.tsx` | No auth guard; lists submissions and updates status, but lacks workflow states (`Archived`, `Published` conversion to `stories`). |
| `/admin/stories` | `app/admin/stories/page.tsx` | Client-only React state initialised from `sampleStories`; edits do not persist to Supabase. |
| `/admin/traditions` | `app/admin/traditions/page.tsx` | Client-only React state initialised from `sampleTraditions`; edits do not persist to Supabase. |
| `/admin/puzzles` | `app/admin/puzzles/page.tsx` | Client-only React state initialised from `presetPuzzles`; edits do not persist to Supabase. |

---

## 4. Existing Supabase Integration & Live Database Inspection

- **Environment Variables (`.env.local`):**
  - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`, and `SUPABASE_DB_URL` are present.
  - Note: `SUPABASE_DB_URL` had a trailing whitespace character before `=`, which has been noted for cleanup.
- **Live Database State (Inspected directly via `SUPABASE_DB_URL`):**
  - **`public` schema tables:** **None** (0 tables exist in `public`). None of the local SQL migration files had been executed against the live database.
  - **`storage.buckets`:** **Empty** (`[]`). The `community-media` bucket has not been created yet.
  - **RLS Policies (`pg_policies`):** **None** in `public` or `storage`.
  - **`auth.users`:** **0 users** exist in Supabase Auth.
- **Client Code (`lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/services/contentService.ts`):**
  - `contentService` has partial read/insert methods for `traditions`, `stories`, `submissions`, and `game_puzzles`, but most pages bypass it and import `sampleStories`/`sampleTraditions` directly.
  - No `SUPABASE_SERVICE_ROLE_KEY` server client exists for secure server-side operations (anonymous submission uploads, private game solution validation).

---

## 5. Security, Design & Content Findings (Gaps Identified)

1. **Colour Scheme & Visual Consistency:**
   - Currently uses Deep Indigo (`#25234A`), Burnt Orange (`#C66B35`), Ivory (`#F8F5ED`), plus `bg-black`, `text-white`, `emerald-*`, `amber-*`, and `red-*` classes.
   - Must be unified to the required palette: Beige `#F5E9D7`, Darker beige `#E8D5B5`, Flame orange `#E8731A`, Deep red `#A62B1F`, Gold `#C9A227`, Very dark grey `#1E1E1E`, Dark overlay `#2A2A2A` (zero pure black, zero blues/purples, zero stark white backgrounds).
2. **Typography:**
   - Currently loads `Cormorant Garamond`, `Cinzel`, and `Inter`.
   - Must be updated to **EB Garamond (500)** for `h1`–`h3`/titles and **Oswald (400)** for `h4`–`h6`/subheadings/taglines/card subtitles, with readable body copy.
3. **Homepage & Hero:**
   - Hero is currently a 2-column dark indigo block with a small poster card rather than a full-viewport (`100vw` x `100vh`) migration video/media showcase with `object-fit: cover`.
   - Missing dedicated homepage section for **Origin and meaning of the term Parsi**.
   - Creator credit must read **Created by Theia Ginwalla**.
4. **Logo & Favicon:**
   - Currently uses a generic Lucide `<Flame />` icon inside a circle. Needs a bespoke inline SVG flame logo (outer teardrop, curved tip, lighter inner flame, deep-red-to-orange-to-gold gradient) shared across Navigation, Homepage, and Favicon.
5. **Zoroastrianism Belief Routes:**
   - `BeliefsCards` links to `/zoroastrianism#good-thoughts` etc., which do not exist as IDs or separate pages. Needs dedicated independent routes per topic (`/zoroastrianism/[slug]`) with metadata and back links.
6. **Migration Map (`InteractiveMigrationMap.tsx`):**
   - Currently uses dark purple/indigo colours, pure black (`#121024`), `animate-ping`/`animate-pulse` idle animations, and lacks zoom/reset/replay controls, legend, and full keyboard accessibility.
7. **Wording, Credits & UI Polish:**
   - Navbar CTA currently says `"Contribute"` instead of `"Share Your Story"` (`"Share"` on small screens).
   - Visible `"Supabase Connected"` / `"Local Archive Mode"` badges exist in `Navbar.tsx` and `AdminLayout.tsx`.
   - References to `Charan` / `Charan G` appear in `Footer.tsx`, `AboutCreatorSection.tsx`, `app/about/page.tsx`, `README.md`, and `PROJECT_TECHNICAL_GUIDE.md`.
   - Emojis appear in UI labels/messages; em dashes appear in copy; American spellings appear in places instead of British English.
8. **Content & Stock Photography:**
   - `lib/data/storiesData.ts` and `supabase/seed.sql` contain invented personal stories and fictional contributor names (`Ratan Irani`, `Meher Ginwalla`, `Cyrus Mistry`, `Diana Engineer`, `Feroze Bharucha`), as well as generic Unsplash stock URLs. These must be replaced with honest, non-fabricated placeholders/empty states for personal stories and clearly attributed/appropriate cultural media or bespoke SVG illustrations where real photographs await supply from Theia.
9. **Word Game Security & Mechanics:**
   - `puzzlesData.ts` embeds full answer chains inside `hint` strings exposed to the client, pre-locks letters matching `FIRE` on the starting word, uses a small word list, and has short 3–5 step chains.
   - Must move puzzle chains/validation/single-next-word hints to server-side API + private Supabase table, remove pre-locked starting letters, expand common English 4-letter word pool, lengthen/challenge chains with wrong turns, and cap hints per round.
10. **Admin Authentication & CMS:**
    - Admin pages currently lack real server/session authorization checks, lack an `admin_users` or role-verification mechanism, and do not persist edits to Supabase.
    - Need `educational_topics`, `traditions`, `stories`, `story_traditions`, `story_media`, `story_submissions`, `game_puzzles`, private `game_puzzle_solutions`, `admin_profiles` (or role check), private/public storage buckets, and full CMS CRUD.
