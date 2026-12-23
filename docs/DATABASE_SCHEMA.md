# Database Schema Reference

**Database Engine:** Supabase PostgreSQL  
**Primary Key Strategy:** UUID (`gen_random_uuid()`)  
**Timestamps:** `created_at` and `updated_at` (`TIMESTAMPTZ`) maintained automatically via triggers.

---

## Tables Overview

### 1. `public.admin_users`
Maps verified Supabase Auth users to site administration roles.
- `user_id` (UUID, PK, FK → `auth.users.id`)
- `email` (TEXT, UNIQUE)
- `display_name` (TEXT, default `'Theia Ginwalla'`)
- `role` (TEXT: `'admin'` or `'editor'`)
- `created_at`, `updated_at`

### 2. `public.educational_topics`
CMS-managed pages for Zoroastrian beliefs and educational topics (`/zoroastrianism/[slug]`).
- `id` (UUID, PK)
- `slug` (TEXT, UNIQUE)
- `title`, `subtitle`, `short_description`, `content` (TEXT)
- `image_url` (TEXT, nullable)
- `source_references` (TEXT[])
- `display_order` (INTEGER)
- `published` (BOOLEAN)
- `created_at`, `updated_at`

### 3. `public.categories`
Organisational taxonomy for community stories (`oral-histories`, `ceremonies`, `culinary`, `sacred-places`, `community-migration`).
- `id` (UUID, PK), `name`, `slug` (UNIQUE), `description`, `created_at`, `updated_at`

### 4. `public.traditions`
Customs, ceremonies, festivals, and culinary heritage (`/traditions/[slug]`).
- `id` (UUID, PK), `title`, `slug` (UNIQUE), `subtitle`, `description`, `content`, `historical_significance`
- `key_elements` (TEXT[]), `related_traditions` (TEXT[]), `image_url`, `additional_media` (JSONB)
- `category`, `display_order` (INTEGER), `published` (BOOLEAN)
- `created_at`, `updated_at`

### 5. `public.stories`
Published and draft oral histories contributed by community members (`/stories/[slug]`).
- `id` (UUID, PK), `title`, `slug` (UNIQUE), `short_description`, `content`
- `contributor_name`, `display_contributor_name` (BOOLEAN), `contributor_age`, `contributor_location`
- `category_id` (FK → `categories.id`), `tradition_slug`, `featured_image`, `video_url`, `audio_url`
- `published`, `featured`, `archived` (BOOLEAN), `published_at`, `created_at`, `updated_at`

### 6. `public.story_traditions`
Many-to-many junction table linking a community story to multiple traditions.
- `id` (UUID, PK), `story_id` (FK → `stories.id`), `tradition_id` (FK → `traditions.id`), `UNIQUE(story_id, tradition_id)`

### 7. `public.story_media`
Metadata for photographs, videos, audio recordings, and historical documents stored in Supabase Storage.
- `id` (UUID, PK), `story_id` (FK), `tradition_id` (FK), `file_name`, `storage_path`, `file_url`, `file_type`, `caption`, `alt_text`, `display_order`, `created_at`, `updated_at`

### 8. `public.story_submissions`
Protected moderation queue for visitor-submitted memories. Never publicly readable.
- `id` (UUID, PK), `title`, `story_content`, `contributor_name`, `display_name_consent`, `email` (private), `related_tradition_slug`, `category`, `attachment_paths` (TEXT[]), `image_url`, `consent_given`, `status` (`'pending' | 'approved' | 'published' | 'rejected' | 'archived'`), `admin_notes`, `published_story_id` (FK), `created_at`, `updated_at`

### 9. `public.game_puzzles` & `public.game_puzzle_solutions`
- `game_puzzles` holds public-safe puzzle metadata (`id`, `puzzle_date`, `starting_word`, `target_word`, `difficulty`, `min_steps`, `active`, `metadata`).
- `game_puzzle_solutions` holds private `solution_chain` (`TEXT[]`), accessible only via admin RLS or server-side service role for hint verification.

---

## Storage Buckets

1. **`public-heritage-media`** (`public = true`, 10 MB limit): Approved images, audio, video, and documents for published stories, traditions, and educational topics.
2. **`private-submissions`** (`public = false`, 5 MB limit): Pending visitor submission attachments, accessible only to verified admins or server-side upload routes.
