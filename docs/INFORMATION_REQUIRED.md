# Information and Assets Still Required

Only items that cannot be researched, inferred, or generated without direct input from **Theia Ginwalla** or the project owner are listed below.

---

## 1. Required Before Launch

### A. Administrator Account Setup (Supabase Authentication)
- **What is needed:** Create Theia Ginwalla's login account in Supabase Authentication using her chosen email address and password, and add her User UUID to `public.admin_users` (`role = 'admin'`).
- **Where it is used:** Protects `/admin/login`, `/admin/dashboard`, `/admin/submissions`, `/admin/stories`, `/admin/traditions`, `/admin/topics`, `/admin/puzzles`, and `/api/admin/*`.
- **Format / Steps:** Follow Section 2 of [`docs/SUPABASE_SETUP.md`](SUPABASE_SETUP.md).

### B. Legal Review of Privacy and Submission Consent Text
- **What is needed:** Review and approve the draft Privacy Policy and Submission Consent wording in `app/privacy/page.tsx` and `components/forms/StorySubmissionForm.tsx`, and add a real contact email address for contributors requesting edits or removal.
- **Where it is used:** `/privacy` and `/share-story`.

### C. Production Environment Variables (Vercel)
- **What is needed:** Ensure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` (set to the final production domain) are configured in Vercel Project Settings before deploying.

### D. Final Animated Migration Video
- **What is needed:** The finished animated storytelling video illustrating the Persian migration, plus a high-resolution poster image.
- **Where it is used:** Full-screen Hero section (`components/home/HeroSection.tsx`) on `/`.
- **Format & Dimensions:** MP4 (H.264), `1920 x 1080` px (16:9), plus `JPG`/`WebP` poster image placed at `public/videos/parsi-migration.mp4` and `public/images/hero-poster.jpg`.

---

## 2. Content Theia Should Provide

### A. Creator Portrait and Personal Reflection
- **What is needed:** A portrait photograph of Theia Ginwalla and her personal statement describing her motivation and family connection to the project.
- **Where it is used:** Homepage Creator section (`components/home/AboutCreatorSection.tsx`) and `/about` (`app/about/page.tsx`).
- **Format:** `JPG` or `WebP` (minimum `800 x 800` px) + written text.

### B. Authentic Community Stories and Oral History Interviews
- **What is needed:** Genuine written oral histories, elder interview transcripts, contributor names (with explicit display consent), optional ages/locations, and optional audio/video interview snippets.
- **Where it is used:** Community Stories section on `/`, `/stories`, `/stories/[slug]`, and linked `/traditions/[slug]` pages.
- **Format:** Submitted via `/share-story` or published directly through `/admin/stories` (`MP3` under 10 MB for audio, `MP4` for video, `JPG`/`WebP` for photos).

### C. Authentic Cultural and Family Photographs
- **What is needed:** Original or appropriately licensed photographs for traditions (Navjote, Navroz, Lagan, Fire Temples exterior, Parsi cuisine) and Zoroastrian educational pages (Persepolis reliefs, manuscript folios).
- **Where it is used:** `/traditions`, `/traditions/[slug]`, `/zoroastrianism/[slug]`, and homepage Traditions carousel.
- **Format:** `JPG` or `WebP` (`1200 x 800` px recommended, under 5 MB), uploaded directly in `/admin/traditions` and `/admin/topics`.

### D. Community Review of Educational and Historical Text
- **What is needed:** Review by Theia Ginwalla (and any community elders or scholars she consults) of the educational descriptions in `educational_topics`, `traditions`, and `/journey` to confirm alignment with her research goals.
