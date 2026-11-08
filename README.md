# The Last Words – Generations Exchange
### Parsi & Zoroastrian Cultural Preservation and Digital Storytelling Platform

> **Project Concept & Research:** Theia Ginwalla (Student Researcher)  
> **Technical Guidance & Architecture:** Charan G (AI/ML & Full-Stack Mentor)  
> **Development Priority:** Editorial Museum Frontend Design & Full-Stack Supabase Architecture

---

## 1. Project Overview

**The Last Words – Generations Exchange** is a cultural heritage web platform designed to preserve and celebrate Zoroastrian and Parsi identity, oral histories, sacred rituals, historical journeys, and intergenerational family memories.

The platform bridges generations by enabling youth to record and archive memories from community elders while giving visitors outside the community an authentic, nuanced introduction to one of humanity's oldest ethical monotheistic faiths.

### Core Visual Aesthetic: Editorial Museum & Living Archive
The website is styled as a premium cultural digital museum, combining:
- **Museum Exhibition Dignity:** Large, respectful typography, high-contrast editorial layouts, and authentic cultural iconography.
- **Warm Living Colors:**
  - **Deep Indigo (`#25234A`):** Dignified sanctuary backgrounds, sacred focus.
  - **Burnt Orange (`#C66B35`):** Joyful celebration, sunrise accents, call-to-action highlights.
  - **Warm Gold (`#D8AA55`):** Sacred flame illumination, Faravahar and brass urn highlights.
  - **Ivory White (`#F8F5ED`):** Clean, parchment-inspired editorial reading surface.
  - **Soft Beige (`#EDE5D7`):** Warm borders and card containers.
- **Ethical Integrity:** Explicit distinction between poetic oral lore (*Qissa-i Sanjan*) and archaeological history. Mandatory informed consent and curator approval before any public archiving.

---

## 2. Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict type safety)
- **Styling:** Tailwind CSS with custom editorial extensions
- **Animation:** Motion / Framer Motion
- **Icons:** Lucide React
- **Backend & Database:** Supabase PostgreSQL
- **Storage:** Supabase Storage (`community-media` bucket)
- **Authentication:** Supabase Auth (Administrator portal)
- **Hosting & Deployment:** Vercel (Edge-optimized)
- **Version Control:** Git & GitHub

---

## 3. Website Structure & Navigation Routes

| Route | Page Name | Description |
| :--- | :--- | :--- |
| `/` | **Homepage** | Full editorial introduction, animated visual experience, video placeholder slot, beliefs cards, journey preview, traditions carousel, community stories, game teaser, creator note. |
| `/zoroastrianism` | **Understanding Zoroastrianism** | Monotheistic origins, Zarathustra, Ahura Mazda, Gathas, Avesta, Good Thoughts/Words/Deeds, Sacred Fire (Atash), and Faravahar anatomy. |
| `/journey` | **The Parsi Journey** | Historical exodus from Khorasan/Pars, Hormuz, Isle of Diu, Sanjan landing, "Sugar in Milk" dialogue with King Jadi Rana, and modern contributions. Features interactive map waypoints. |
| `/traditions` | **Traditions Archive** | Filterable archive of cultural practices: Navjote, Navroz, Lagan, Atash Behram, Gahambars, and Culinary Heritage. |
| `/traditions/[slug]` | **Tradition Detail** | In-depth ceremonial guide, historical significance, sacred element breakdown, and connected community memoirs. |
| `/stories` | **Community Stories** | Searchable oral history archive with audio/video indicator badges and personal elder recollections. |
| `/stories/[slug]` | **Story Detail Page** | Full reading experience, contributor credentials, location, audio interview player, and related tradition links. |
| `/game` | **Daily Word Ladder** | Fully functional daily puzzle: transform a 4-letter word to **FIRE** one letter at a time with correct-letter locking rules. |
| `/share-story` | **Share Your Story** | Community submission form with client validation, image upload, and mandatory consent checkboxes. |
| `/about` | **About the Project** | Theia Ginwalla's student motivation, mentor details, ethical archiving standards, and editable vision. |
| `/admin/login` | **Curator Login** | Administrator authentication with Supabase Auth + 1-click Demo Admin Mode for local demonstration. |
| `/admin/dashboard` | **Admin Dashboard** | Real-time counts of pending submissions, published memoirs, traditions, and active puzzle management. |
| `/admin/submissions`| **Submissions Review** | Curator queue to review, inspect, approve, or reject visitor submissions. |
| `/admin/stories` | **Manage Stories** | Add new stories, toggle publish status, and edit oral memoirs without touching source code. |
| `/admin/traditions` | **Manage Traditions** | Edit ritual descriptions and update historical commentaries. |
| `/admin/puzzles` | **Manage Daily Puzzles**| Schedule new starting words and hints for future dates. |

---

## 4. Windows Quick-Start Guide (Local Development)

### A. Prerequisites
Ensure you have the following installed on your Windows PC:
1. **Node.js (v18.18 or higher / v20+ recommended):** Download from [nodejs.org](https://nodejs.org).
2. **Git for Windows:** Download from [git-scm.com](https://git-scm.com).
3. **PowerShell** (pre-installed on Windows).

Check versions in PowerShell:
```powershell
node -v
npm -v
git --version
```

### B. Run the Project Locally
Open PowerShell and navigate to the project folder:
```powershell
cd "d:\CreatED\Last Words Project"
```

1. **Install dependencies** (if not already installed):
```powershell
npm install
```

2. **Configure Environment Variables:**
Create your `.env.local` file from the provided template:
```powershell
Copy-Item .env.example .env.local
```

*(Note: The project operates in **Local Demo Mode** even without Supabase credentials. All sample stories, traditions, and games are fully operational out of the box).*

3. **Start the local Next.js development server:**
```powershell
npm run dev
```

4. **Open your browser:**
Navigate to:
```
http://localhost:3000
```

---

## 5. Supabase Setup Guide (Step-by-Step Dashboard Instructions)

When you are ready to connect a live Supabase backend:

### Step 1: Create a Free Supabase Project
1. Go to [supabase.com](https://supabase.com) and click **Sign Up** or **Sign In**.
2. Click **New Project**.
3. Select an organization (or create one), enter the project name: `the-last-words`.
4. Choose a strong database password (keep this recorded).
5. Select the region closest to your audience (e.g., `South Asia (Mumbai)` or `Central Europe`).
6. Click **Create new project** and wait 1–2 minutes for provisioning.

### Step 2: Obtain API Keys
1. In the Supabase left sidebar, click the **Settings** (gear icon) at the bottom.
2. Select **API** under Project Settings.
3. Locate two values:
   - **Project URL:** `https://xxxxxxxxxxxxxxxx.supabase.co`
   - **Project API Keys -> `anon` `public`:** `eyJhbGciOiJIUzI1NiIsIn...`
4. Open your `.env.local` file and paste these values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsIn...
   ```

### Step 3: Run SQL Migrations
1. In the Supabase left sidebar, click **SQL Editor**.
2. Click **New Query**.
3. Open the file `supabase/migrations/01_initial_schema.sql` on your computer, copy all text, paste it into the SQL Editor, and click **Run**.
4. Open `supabase/migrations/02_rls_policies.sql`, paste, and click **Run**.
5. Open `supabase/migrations/03_storage.sql`, paste, and click **Run**.
6. Open `supabase/seed.sql`, paste, and click **Run** to populate the database with authentic Parsi traditions, stories, and game puzzles!

### Step 4: Storage Bucket Verification
1. In the Supabase sidebar, click **Storage**.
2. Verify that the bucket `community-media` exists.
3. The policies created by `03_storage.sql` automatically permit public reads for approved media while restricting direct uploads to the `submissions/` folder.

### Step 5: Create Administrator Account
1. In the Supabase sidebar, click **Authentication** -> **Users**.
2. Click **Add User** -> **Create user**.
3. Enter an email (e.g., `theia@parsiwords.org`) and password.
4. Toggle **Auto Confirm User?** to **ON** and click **Create user**.
5. Now you can log in at `http://localhost:3000/admin/login` using these credentials!

---

## 6. GitHub Setup & Version Control

To initialize Git and push this project to GitHub:

1. Open PowerShell in the project folder:
```powershell
cd "d:\CreatED\Last Words Project"
```

2. Initialize Git and stage files:
```powershell
git init
git add .
git commit -m "Initial commit: The Last Words – Generations Exchange complete cultural platform"
```

3. Create a new repository on [github.com](https://github.com/new):
   - Name: `the-last-words-generations-exchange`
   - Visibility: Public or Private
   - Do NOT check "Initialize with README".

4. Link the remote and push:
```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/the-last-words-generations-exchange.git
git push -u origin main
```

---

## 7. Vercel Production Deployment

1. Sign in to [vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New...** -> **Project**.
3. Find your repository `the-last-words-generations-exchange` and click **Import**.
4. In the **Environment Variables** section, add:
   - `NEXT_PUBLIC_SUPABASE_URL`: *(Your Supabase URL)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: *(Your Supabase Anon Key)*
5. Click **Deploy**.
6. Vercel will build and launch the site with free global CDN and HTTPS in under 2 minutes.

---

## 8. Troubleshooting & Common Questions

### Q: Does the website run if I don't have Supabase configured yet?
**Yes!** The application was engineered with a graceful local fallback. If Supabase keys are missing or left as placeholders, the site automatically serves authentic cultural seed data from `lib/data/` and saves visitor submissions into local storage. When you connect Supabase later, it smoothly transitions to live PostgreSQL.

### Q: "Port 3000 is already in use"
In PowerShell:
```powershell
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force
```
Or start Next.js on an alternate port:
```powershell
npm run dev -- -p 3001
```

### Q: How do I integrate the student's animated video later?
Place the video file into `public/videos/parsi-migration.mp4` or host it on YouTube. The video container in `components/home/HeroSection.tsx` has pre-configured player slots ready to display the video.

### Q: How does the Daily Word Game validate words?
The game references `lib/data/wordsList.ts`, containing a curated dictionary of common 4-letter English words. Each move validates:
1. Exactly 4 letters.
2. Word exists in dictionary.
3. Exactly one letter changed.
4. Correct-position letters locking rule enforced.
5. Win condition reached when word equals **FIRE**.

---

## 9. Cultural Preservation & Archival Honor

*Humata, Hukhta, Huvarshta* — Good Thoughts, Good Words, Good Deeds.  
May this platform preserve the voices, laughter, and wisdom of our ancestors for centuries to come.

