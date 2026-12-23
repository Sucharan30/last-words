# The Last Words – Generations Exchange
## Comprehensive Project Technical Architecture & Developer Guide

> **Prepared For:** Theia Ginwalla  
> **Site Admin:** Theia Ginwalla  
> **Project Scope:** Digital Storytelling and Cultural Preservation Archive for Parsi and Zoroastrian Heritage

---

## Welcome to Your Codebase!

This guide is written specifically for you to understand how **The Last Words – Generations Exchange** is built. By the end of this guide, you will know:
- Exactly how every folder and file is organized.
- How the website displays content, styles, and animations.
- How the backend and Supabase database connect together.
- How interactive features like the Word Ladder game and Story Submission form work.
- How to add new pages, modify traditions, change colors, and add database fields with confidence.

---

# 1. Project Structure & File Map

Here is the actual file layout of your project. Next.js uses what is called the **App Router**, which means **folders represent web pages (URLs)**.

```text
Last Words Project/
├── app/                          # All website pages and routes (URL addresses)
│   ├── layout.tsx                # Master website wrapper (Navbar, Fonts, Footer)
│   ├── globals.css               # Global CSS styles, color variables, custom scrollbars
│   ├── page.tsx                  # The Homepage (http://localhost:3000/)
│   ├── zoroastrianism/page.tsx   # Understanding Zoroastrianism informational page
│   ├── journey/page.tsx          # The Parsi Journey & Interactive Map page
│   ├── traditions/
│   │   ├── page.tsx              # Traditions Archive (Searchable directory)
│   │   └── [slug]/page.tsx       # Dynamic detail page for each individual tradition
│   ├── stories/
│   │   ├── page.tsx              # Community Oral History Archive
│   │   └── [slug]/page.tsx       # Dynamic detail page for each individual story
│   ├── game/page.tsx             # Four-Letter Word Ladder Game ("The Path to FIRE")
│   ├── share-story/page.tsx      # Community Submission Form (Pending curator review)
│   ├── about/page.tsx            # About The Project, Student Motivation & Ethics
│   └── admin/                    # Curator Administration Portal
│       ├── login/page.tsx        # Curator Login with Demo Access bypass
│       ├── dashboard/page.tsx    # Curator Overview (Stats, pending queue, actions)
│       ├── submissions/page.tsx  # Review, inspect, approve, or reject submissions
│       ├── stories/page.tsx      # Add/edit/delete/publish oral stories
│       ├── traditions/page.tsx   # Edit ritual descriptions & sacred elements
│       └── puzzles/page.tsx      # Schedule daily word game puzzles
│
├── components/                   # Reusable React UI building blocks
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky header, logo, navigation links & mobile drawer
│   │   └── Footer.tsx            # Three pillars banner, sitemap, credits & ethics
│   ├── home/                     # Sections that build the homepage
│   │   ├── HeroSection.tsx       # Animated title & video placeholder slot
│   │   ├── IntroZoroastrianism.tsx # Brief theology introduction
│   │   ├── BeliefsCards.tsx      # 6 interactive clickable belief cards
│   │   ├── JourneyPreview.tsx    # Historical timeline & migration preview
│   │   ├── TraditionsCarousel.tsx# Categorized traditions grid/carousel
│   │   ├── CommunityStoriesSection.tsx # Featured elder oral memoirs
│   │   ├── DailyGameSection.tsx  # Interactive game preview
│   │   ├── ShareStoryCTA.tsx     # Emotional invitation to contribute
│   │   └── AboutCreatorSection.tsx # Student background & project motivation
│   ├── journey/
│   │   └── InteractiveMigrationMap.tsx # Interactive SVG map with waypoints
│   ├── forms/
│   │   └── StorySubmissionForm.tsx # Submission form with image upload & consent
│   ├── game/
│   │   └── WordLadderGame.tsx    # Game engine: dictionary check, letter locks, confetti
│   └── admin/
│       └── AdminLayout.tsx       # Curator portal sidebar and header
│
├── lib/                          # Data, service functions, and utility code
│   ├── data/
│   │   ├── traditionsData.ts     # Authentic cultural data (Navjote, Navroz, Lagan, etc.)
│   │   ├── storiesData.ts        # Authentic oral memoirs from elders
│   │   ├── beliefsData.ts        # Theological beliefs data (Humata, Asha, Atash, etc.)
│   │   ├── puzzlesData.ts        # Daily puzzle schedule & move validator
│   │   └── wordsList.ts          # Dictionary of 1,000+ valid 4-letter English words
│   ├── services/
│   │   └── contentService.ts     # The Brain: Fetches from Supabase OR local mock data
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client & connection checker
│   │   └── server.ts             # Next.js Server Components Supabase client
│   └── utils/
│       └── cn.ts                 # Tailwind class name merger helper
│
├── supabase/                     # Database architecture & SQL scripts
│   ├── migrations/
│   │   ├── 01_initial_schema.sql # Creates tables, UUIDs, foreign keys & indexes
│   │   ├── 02_rls_policies.sql   # Row Level Security (RLS) policies
│   │   └── 03_storage.sql        # Media storage bucket & upload rules
│   └── seed.sql                  # Initial database population data
│
├── types/
│   └── index.ts                  # TypeScript data interfaces (Story, Tradition, etc.)
│
├── public/                       # Static files served directly (Images, videos, icons)
│   ├── images/
│   │   └── scope-diagram.png     # Extracted project diagram
│   └── videos/
│       └── README.txt            # Where to place your final migration MP4 video
│
├── .env.example                  # Template showing required environment variables
├── .env.local                    # Secret local environment variables (DO NOT COMMIT!)
├── .gitignore                    # Tells Git which files to ignore (node_modules, .next)
├── next.config.mjs               # Next.js settings (remote image domains)
├── package.json                  # Project dependencies & npm scripts
├── postcss.config.js             # PostCSS plugins for Tailwind
├── tailwind.config.ts            # Custom design tokens (Indigo, Gold, Orange, Fonts)
└── tsconfig.json                 # TypeScript compiler configuration
```

---

# 2. How the Frontend Works

### A. How Next.js Pages Work (The App Router)
In this project, every folder inside `app/` that contains a file named `page.tsx` automatically becomes a page on your website:
- `app/page.tsx` ➡️ **Homepage** (`/`)
- `app/journey/page.tsx` ➡️ **The Parsi Journey** (`/journey`)
- `app/game/page.tsx` ➡️ **Daily Word Game** (`/game`)

#### Dynamic Routes (`[slug]` Folders)
Notice the folders named `[slug]`:
- `app/traditions/[slug]/page.tsx`
- `app/stories/[slug]/page.tsx`

The `[slug]` is a wildcard placeholder. When someone visits `/traditions/navjote`, Next.js passes `"navjote"` into the page. The code then searches `traditionsData.ts` or Supabase for the tradition where `slug === "navjote"` and displays its full details.

### B. Master Layout (`app/layout.tsx`)
The file `app/layout.tsx` wraps **every single page** on the website. It contains:
- The `<head>` tag which loads Google Fonts (**Cormorant Garamond**, **Cinzel**, and **Inter**).
- The sticky `<Navbar />` at the top.
- The `{children}` prop (where each individual page renders).
- The `<Footer />` at the bottom.

### C. Design System & Custom Colours
The visual design uses a **digital museum** aesthetic. The custom colours are defined in `tailwind.config.ts`:

| Colour Name | Tailwind Class | Hex Code | Meaning / Usage |
| :--- | :--- | :--- | :--- |
| **Deep Indigo** | `bg-parsi-indigo` / `text-parsi-indigo` | `#25234A` | Primary text, sanctuary headers, deep dignity |
| **Dark Indigo** | `bg-parsi-indigo-deep` | `#1C1A38` | Hero backgrounds, dark card containers |
| **Burnt Orange** | `bg-parsi-orange` / `text-parsi-orange` | `#C66B35` | Primary action buttons, active tabs, warm highlights |
| **Warm Gold** | `text-parsi-gold` / `border-parsi-gold` | `#D8AA55` | Sacred flame accents, Faravahar icon, borders |
| **Ivory White** | `bg-parsi-ivory` | `#F8F5ED` | Main page background (soft parchment look) |
| **Soft Beige** | `bg-parsi-beige` | `#EDE5D7` | Card backgrounds, subtle divider lines |

### D. Typography
- **Headings (`h1`, `h2`, `h3`):** Use `font-serif` (Cormorant Garamond or Playfair Display).
- **Body Text:** Uses `font-sans` (Inter) for clean, crisp readability.
- **Accents:** Use `font-cinzel` for classical Roman/Persian titles.

### E. Animations (`framer-motion`)
Animations are handled cleanly using Framer Motion. For example, in `components/home/HeroSection.tsx`:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
>
  ...
</motion.div>
```
This gently fades the element in and floats it upward by 20 pixels when the page loads.

---

# 3. How the Backend & Data Flow Work

One of the best architectural features of this website is the **Dual-Mode Data Layer**:
- **Mode 1 (Local Demo Mode):** Works immediately with zero setup using authentic sample data stored in `lib/data/`. Visitor submissions are stored safely in the browser's `localStorage` so you can test the admin approval workflow right away!
- **Mode 2 (Supabase Connected Mode):** When you paste your Supabase keys into `.env.local`, the site automatically switches to live PostgreSQL queries!

### The Service Bridge: `lib/services/contentService.ts`
All frontend pages request data through `contentService`. You never write raw database code inside your UI components.

```mermaid
flowchart LR
    A["Frontend Page\n(e.g., app/traditions/page.tsx)"] --> B["contentService.getTraditions()"]
    B --> C{"isSupabaseConfigured()?"}
    C -- YES --> D["Query Supabase Database\n(supabase.from('traditions').select())"]
    C -- NO --> E["Return Sample Data\n(sampleTraditions from lib/data/)"]
    D --> F["Render on Screen"]
    E --> F["Render on Screen"]
```

### Files Responsible for Backend Operations:
1. `lib/supabase/client.ts`: Connects the browser to Supabase using `createBrowserClient()`. It also contains `isSupabaseConfigured()`, which checks if valid keys are present.
2. `lib/supabase/server.ts`: Connects server-side Next.js components securely with cookies.
3. `lib/services/contentService.ts`: Contains functions:
   - `getTraditions()` & `getTraditionBySlug(slug)`
   - `getStories(options)` & `getStoryBySlug(slug)`
   - `submitStory(submission)` ➡️ Saves with `status: 'pending'`
   - `getAdminSubmissions()` ➡️ Fetches pending submissions for review
   - `updateSubmissionStatus(id, status)` ➡️ Approves or rejects submissions
   - `getDailyPuzzle(date)` ➡️ Fetches or calculates today's 4-letter puzzle

---

# 4. Database Architecture (Supabase PostgreSQL)

Your database schema is located in `supabase/migrations/01_initial_schema.sql`. Here are the tables:

### Table 1: `categories`
Organizes stories into themes.
- `id` (UUID, Primary Key)
- `name` (e.g., "Oral Histories & Elders", "Ceremonies & Rites")
- `slug` (e.g., "oral-histories")
- `description` (Text summary)

### Table 2: `traditions`
Stores the cultural traditions, rituals, and ceremonies.
- `id` (UUID, Primary Key)
- `title` (e.g., "Navjote Ceremony")
- `slug` (e.g., "navjote") — Used in the URL `/traditions/navjote`
- `subtitle` (Short poetic summary)
- `description` (Introductory paragraph)
- `content` (Full detailed liturgical explanation)
- `historical_significance` (Historical context & diaspora preservation)
- `key_elements` (Array of text items: Sudreh, Kusti, Nahan, etc.)
- `image_url` (Web link or Supabase storage path)
- `category` ('ceremonies' | 'festivals' | 'prayers' | 'food')

### Table 3: `stories`
Stores personal memoirs and elder oral histories.
- `id` (UUID, Primary Key)
- `title` (Story headline)
- `slug` (URL slug, e.g., "scent-of-sandalwood-dadar")
- `short_description` (Teaser text for cards)
- `content` (Full personal memoir)
- `contributor_name` (Name of elder or family member)
- `contributor_age` (e.g., "78")
- `contributor_location` (e.g., "Dadar Parsi Colony, Mumbai")
- `category_id` (Foreign Key linked to `categories.id`)
- `tradition_slug` (Links story to a specific tradition)
- `featured_image` (Image link)
- `audio_url` / `video_url` (Audio recording or video snippet link)
- `published` (Boolean: `true` = public, `false` = draft)
- `featured` (Boolean: show on homepage)

### Table 4: `submissions` (Visitor Story Queue)
When a visitor fills out the "Share Your Story" form, it is saved here.
- `id` (UUID, Primary Key)
- `contributor_name` (Name or "Anonymous")
- `email` (Optional email)
- `title` (Story title)
- `story_content` (Story text)
- `category` (Chosen category)
- `image_url` (Uploaded photo)
- `consent_given` (Boolean: Must be `true`)
- `status` ('pending' | 'approved' | 'rejected') ➡️ **Always starts as 'pending'!**

### Table 5: `game_puzzles`
Stores daily word ladder challenges.
- `id` (UUID)
- `puzzle_date` (Date, UNIQUE) — Prevents duplicate puzzles for the same day
- `starting_word` (4 letters, e.g., "COLD")
- `target_word` (Defaults to "FIRE")
- `difficulty` ('beginner' | 'moderate' | 'challenging')
- `min_steps` (Expected number of steps)
- `hint` (Clue text)

### Row Level Security (RLS) Policies (`supabase/migrations/02_rls_policies.sql`)
To keep the website safe:
1. **Public Visitors:** Can only **read** published stories, traditions, and puzzles.
2. **Public Submissions:** Anyone can **submit** a story, but only with `status = 'pending'`. Public visitors **cannot** read unapproved submissions or modify anything.
3. **Admins:** Only logged-in administrators can view pending submissions, change statuses to `'approved'`, or edit traditions.

---

# 5. Media & File Storage

File storage is configured in `supabase/migrations/03_storage.sql`.

### The `community-media` Bucket
- **Allowed formats:** JPEG, PNG, WebP, GIF
- **Maximum file size:** 5 MB (prevents oversized files from slowing down the site)
- **Folder Structure:**
  - `stories/` ➡️ Images attached to official stories (public read).
  - `traditions/` ➡️ Photos of ceremonies and artifacts (public read).
  - `submissions/` ➡️ Photos uploaded by visitors (private until approved).

### Adding Local Images to the Website
If you want to use local images without uploading to Supabase:
1. Place your image file into: `public/images/my-photo.jpg`
2. In your code, reference it as:
   ```tsx
   <img src="/images/my-photo.jpg" alt="Description" />
   ```

### Adding Your Animated Video
The Hero section (`components/home/HeroSection.tsx`) has a designated slot for your animated Persian migration video:
1. Export your animated video as `parsi-migration.mp4`.
2. Place it in: `public/videos/parsi-migration.mp4`.
3. In `HeroSection.tsx`, replace the image placeholder with a standard HTML5 `<video controls src="/videos/parsi-migration.mp4" />`.

---

# 6. Interactive Features Deep Dive

### A. The Four-Letter Word Ladder Game (`components/game/WordLadderGame.tsx`)
- **Goal:** Transform a starting 4-letter word (e.g. `COLD`) into `FIRE`.
- **How it works:**
  1. **Dictionary Verification:** When you type a word, `validateMove()` checks if it exists in `lib/data/wordsList.ts` (contains over 1,000 valid English 4-letter words).
  2. **Single Letter Check:** It counts how many letters changed from the previous word. If not exactly `1`, it rejects the move.
  3. **The Sacred Lock Rule:** If a letter matches the exact position of the word **FIRE** (e.g., `E` at index 3), it turns green (`bg-emerald-600`) and becomes **locked**. If a player tries to change that letter later, the game blocks it!
  4. **Victory:** When `FIRE` is reached, `canvas-confetti` shoots golden confetti across the screen and explains the Zoroastrian meaning of *Atash*.

### B. Interactive Migration Map (`components/journey/InteractiveMigrationMap.tsx`)
- Located on `/journey`.
- Built using **pure responsive SVG** coordinates.
- Displays the voyage from Ancient Persia (Khorasan & Hormuz) across the Arabian Sea to the Isle of Diu, Sanjan, and Mumbai.
- Clicking any waypoint updates the narrative panel on the right with historical datings, archaeological facts, and distinctions from the *Qissa-i Sanjan*.

### C. Search & Category Filters
- On `/stories` and `/traditions`, users can filter by category or type into the search bar.
- Uses React state (`useState`):
  ```tsx
  const filteredStories = stories.filter((story) => {
    return story.title.toLowerCase().includes(searchQuery.toLowerCase());
  });
  ```
- Filtering happens instantly without reloading the page.

---

# 7. Environment Variables & Security

### Files:
- `.env.example`: The public blueprint. Safe to push to GitHub.
- `.env.local`: **Private!** Contains your real keys. Ignored by `.gitignore`.

```env
# Public Keys (Safe to be read by the browser)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Secret Key (DANGER: NEVER expose in frontend code or commit to GitHub!)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> ⚠️ **Golden Security Rule:** Keys that start with `NEXT_PUBLIC_` are visible in the user's browser. The `SUPABASE_SERVICE_ROLE_KEY` bypasses all security rules and should **NEVER** be used in client-side React components!

---

# 8. Practical How-To Examples (Making Changes)

### Example 1: How to Change Text or Headings on the Homepage
Want to change the subtitle or text in the Hero section?
1. Open [`components/home/HeroSection.tsx`](file:///d:/CreatED/Last%20Words%20Project/components/home/HeroSection.tsx).
2. Locate line 42:
   ```tsx
   <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-parsi-ivory leading-[1.08]">
     The Last Words
   </h1>
   <p className="text-xl sm:text-2xl font-serif italic text-parsi-gold-light tracking-wide">
     Generations Exchange
   </p>
   ```
3. Edit the text and save the file (`Cmd + S` on Mac / `Ctrl + S` on Windows). Next.js will auto-refresh the browser instantly!

---

### Example 2: How to Add a New Website Page (e.g., `/recipes`)
Want to add a dedicated Parsi Recipes page?
1. Create a new folder inside `app/` called `recipes`:
   `app/recipes/page.tsx`
2. Add this code inside `app/recipes/page.tsx`:
   ```tsx
   import React from 'react';

   export default function RecipesPage() {
     return (
       <div className="max-w-5xl mx-auto px-4 py-16">
         <h1 className="font-serif text-4xl font-bold text-parsi-indigo">
           Traditional Parsi Recipes
         </h1>
         <p className="mt-4 text-parsi-indigo/80">
           Explore Sunday Dhansak, Patra ni Machhi, and Lagan nu Custard.
         </p>
       </div>
     );
   }
   ```
3. Add a link to it in `components/layout/Navbar.tsx`:
   ```tsx
   { label: 'Recipes', href: '/recipes' },
   ```
4. Visit `http://localhost:3000/recipes` — your new page is live!

---

### Example 3: How to Add a New Cultural Tradition
To add a new ceremony (e.g. *Farvardokht* or *Jashan*):
1. Open [`lib/data/traditionsData.ts`](file:///d:/CreatED/Last%20Words%20Project/lib/data/traditionsData.ts).
2. Add a new object to the `sampleTraditions` array:
   ```ts
   {
     id: 't-jashan',
     title: 'Jashan Ceremony',
     slug: 'jashan',
     subtitle: 'Thanksgiving Ritual of Communal Blessing',
     description: 'A ceremony of gratitude and thanksgiving performed by Mobeds to bless a new home, milestone, or memorial.',
     content: `The Jashan ceremony is a communal prayer of thanksgiving...`,
     historical_significance: 'One of the most frequent communal gatherings in Zoroastrian life.',
     key_elements: ['Afarghan (fire urn)', 'Fruits & flowers', 'Malido (sweet offering)', 'Milk & wine'],
     image_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
     category: 'ceremonies',
   },
   ```
3. Save the file. It will automatically show up in the Traditions Carousel, on the `/traditions` archive, and generate a detail page at `/traditions/jashan`!

---

### Example 4: How to Change Brand Colours
Want to adjust the Burnt Orange or Deep Indigo shade?
1. Open [`tailwind.config.ts`](file:///d:/CreatED/Last%20Words%20Project/tailwind.config.ts).
2. Locate the `colors` section:
   ```ts
   colors: {
     parsi: {
       indigo: {
         DEFAULT: "#25234A", // Change your primary indigo here
       },
       orange: {
         DEFAULT: "#C66B35", // Change your primary orange here
       },
       gold: {
         DEFAULT: "#D8AA55", // Change your gold accent here
       },
     }
   }
   ```
3. Change the Hex code. Every button, border, and badge across the entire site that uses that class will update automatically!

---

### Example 5: How to Add a New Field to the Database
Suppose you want to add an `audio_duration` (e.g., "4 mins 20 secs") to stories:
1. **Update the TypeScript type** in [`types/index.ts`](file:///d:/CreatED/Last%20Words%20Project/types/index.ts):
   ```ts
   export interface Story {
     // ... existing fields ...
     audio_duration?: string; // Add this line
   }
   ```
2. **Update the SQL database** by running this query in Supabase SQL Editor:
   ```sql
   ALTER TABLE public.stories ADD COLUMN audio_duration VARCHAR(50);
   ```
3. **Display it in your React component** (`app/stories/[slug]/page.tsx`):
   ```tsx
   {story.audio_duration && (
     <span className="text-xs text-parsi-gold">Duration: {story.audio_duration}</span>
   )}
   ```

---

# 9. Running, Testing, & Deploying

### Running Locally
Open your Terminal (Mac) or PowerShell (Windows) in the project folder:
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### Verifying Before Pushing (Catching Errors Early)
Always run these two checks before pushing your code to GitHub:

1. **TypeScript Typecheck** (checks for typos and invalid variable names):
   ```bash
   npx tsc --noEmit
   ```
   *(If it prints nothing and exits with 0, all your TypeScript types are 100% correct).*

2. **Production Build Test** (simulates exactly how Vercel will build the website):
   ```bash
   npm run build
   ```
   *(Ensure all static routes compile with green checkmarks).*

### Pushing Your Changes to GitHub
```bash
git status               # Check what files you changed
git add .                # Stage all changes
git commit -m "Explain what you changed" # Save the snapshot
git push origin main     # Upload to GitHub
```

---

# Summary Checklist for Mentoring Sessions

- [x] **Frontend:** Uses Next.js App Router (`app/`), Tailwind CSS (`tailwind.config.ts`), and Framer Motion.
- [x] **Backend:** Handled seamlessly via `lib/services/contentService.ts` with local mock fallback.
- [x] **Database:** 5 relational PostgreSQL tables with Row Level Security in `supabase/migrations/`.
- [x] **Interactive Game:** 4-letter word ladder reaching `FIRE` with dictionary checks in `components/game/WordLadderGame.tsx`.
- [x] **Interactive Map:** Custom responsive SVG cartographic route in `components/journey/InteractiveMigrationMap.tsx`.
- [x] **Curator Admin:** Protected portal for reviewing community story submissions at `/admin/dashboard`.

*May this platform empower you to build, preserve, and inspire across generations!*
