-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Migration 04: Complete Non-Destructive Heritage Archive Schema
-- Safe & idempotent: reconciles existing schema without dropping data.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------------------------
-- 1. ADMIN USERS (Secure Role Mapping)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE,
    display_name TEXT NOT NULL DEFAULT 'Theia Ginwalla',
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON public.admin_users
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 2. EDUCATIONAL TOPICS (Beliefs & Zoroastrianism CMS)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.educational_topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    subtitle TEXT,
    short_description TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    source_references TEXT[] DEFAULT '{}',
    display_order INTEGER NOT NULL DEFAULT 0,
    published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_educational_topics_slug ON public.educational_topics(slug);
CREATE INDEX IF NOT EXISTS idx_educational_topics_order ON public.educational_topics(display_order, published);

DROP TRIGGER IF EXISTS update_educational_topics_updated_at ON public.educational_topics;
CREATE TRIGGER update_educational_topics_updated_at
    BEFORE UPDATE ON public.educational_topics
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 3. CATEGORIES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.categories ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
CREATE INDEX IF NOT EXISTS idx_categories_slug ON public.categories(slug);

DROP TRIGGER IF EXISTS update_categories_updated_at ON public.categories;
CREATE TRIGGER update_categories_updated_at
    BEFORE UPDATE ON public.categories
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 4. TRADITIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.traditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    subtitle TEXT,
    description TEXT NOT NULL,
    content TEXT NOT NULL,
    historical_significance TEXT,
    key_elements TEXT[] DEFAULT '{}',
    related_traditions TEXT[] DEFAULT '{}',
    image_url TEXT,
    additional_media JSONB NOT NULL DEFAULT '[]'::jsonb,
    category TEXT NOT NULL DEFAULT 'ceremonies',
    display_order INTEGER NOT NULL DEFAULT 0,
    published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.traditions ALTER COLUMN image_url DROP NOT NULL;
ALTER TABLE public.traditions ADD COLUMN IF NOT EXISTS related_traditions TEXT[] DEFAULT '{}';
ALTER TABLE public.traditions ADD COLUMN IF NOT EXISTS additional_media JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.traditions ADD COLUMN IF NOT EXISTS display_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.traditions ADD COLUMN IF NOT EXISTS published BOOLEAN NOT NULL DEFAULT TRUE;

CREATE INDEX IF NOT EXISTS idx_traditions_slug ON public.traditions(slug);
CREATE INDEX IF NOT EXISTS idx_traditions_category ON public.traditions(category);
CREATE INDEX IF NOT EXISTS idx_traditions_order ON public.traditions(display_order, published);

DROP TRIGGER IF EXISTS update_traditions_updated_at ON public.traditions;
CREATE TRIGGER update_traditions_updated_at
    BEFORE UPDATE ON public.traditions
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 5. STORIES (Community Oral Histories)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    short_description TEXT NOT NULL,
    content TEXT NOT NULL,
    contributor_name TEXT NOT NULL DEFAULT 'Anonymous',
    display_contributor_name BOOLEAN NOT NULL DEFAULT TRUE,
    contributor_age TEXT,
    contributor_location TEXT,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    tradition_slug TEXT,
    featured_image TEXT,
    video_url TEXT,
    audio_url TEXT,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    archived BOOLEAN NOT NULL DEFAULT FALSE,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.stories ALTER COLUMN featured_image DROP NOT NULL;
ALTER TABLE public.stories ADD COLUMN IF NOT EXISTS display_contributor_name BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.stories ADD COLUMN IF NOT EXISTS archived BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.stories ADD COLUMN IF NOT EXISTS published_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_stories_slug ON public.stories(slug);
CREATE INDEX IF NOT EXISTS idx_stories_published ON public.stories(published, archived);
CREATE INDEX IF NOT EXISTS idx_stories_featured ON public.stories(featured);
CREATE INDEX IF NOT EXISTS idx_stories_category_id ON public.stories(category_id);

DROP TRIGGER IF EXISTS update_stories_updated_at ON public.stories;
CREATE TRIGGER update_stories_updated_at
    BEFORE UPDATE ON public.stories
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 6. STORY_TRADITIONS (Many-to-Many Junction)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.story_traditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE,
    tradition_id UUID NOT NULL REFERENCES public.traditions(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(story_id, tradition_id)
);

CREATE INDEX IF NOT EXISTS idx_story_traditions_story_id ON public.story_traditions(story_id);
CREATE INDEX IF NOT EXISTS idx_story_traditions_tradition_id ON public.story_traditions(tradition_id);

-- ------------------------------------------------------------------------------
-- 7. STORY_MEDIA (Photographs, Audio, Video, Historical Documents)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.story_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE,
    tradition_id UUID REFERENCES public.traditions(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    storage_path TEXT,
    file_url TEXT NOT NULL,
    file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video', 'audio', 'document')),
    caption TEXT,
    alt_text TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.story_media ALTER COLUMN story_id DROP NOT NULL;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS tradition_id UUID REFERENCES public.traditions(id) ON DELETE CASCADE;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS storage_path TEXT;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS caption TEXT;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS alt_text TEXT;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS display_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.story_media ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS idx_story_media_story_id ON public.story_media(story_id);
CREATE INDEX IF NOT EXISTS idx_story_media_tradition_id ON public.story_media(tradition_id);

DROP TRIGGER IF EXISTS update_story_media_updated_at ON public.story_media;
CREATE TRIGGER update_story_media_updated_at
    BEFORE UPDATE ON public.story_media
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 8. STORY_SUBMISSIONS (Pending Review -> Approved -> Published / Rejected / Archived)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.story_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    story_content TEXT NOT NULL,
    contributor_name TEXT NOT NULL DEFAULT 'Anonymous',
    display_name_consent BOOLEAN NOT NULL DEFAULT FALSE,
    email TEXT,
    related_tradition_slug TEXT,
    category TEXT,
    attachment_paths TEXT[] NOT NULL DEFAULT '{}',
    image_url TEXT,
    consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'published', 'rejected', 'archived')),
    admin_notes TEXT,
    published_story_id UUID REFERENCES public.stories(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_story_submissions_status ON public.story_submissions(status);
CREATE INDEX IF NOT EXISTS idx_story_submissions_created_at ON public.story_submissions(created_at DESC);

DROP TRIGGER IF EXISTS update_story_submissions_updated_at ON public.story_submissions;
CREATE TRIGGER update_story_submissions_updated_at
    BEFORE UPDATE ON public.story_submissions
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- ------------------------------------------------------------------------------
-- 9. GAME PUZZLES & PRIVATE SOLUTIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.game_puzzles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    puzzle_date DATE UNIQUE,
    starting_word CHAR(4) NOT NULL,
    target_word CHAR(4) NOT NULL DEFAULT 'FIRE',
    difficulty TEXT NOT NULL DEFAULT 'moderate' CHECK (difficulty IN ('beginner', 'moderate', 'challenging')),
    min_steps INTEGER NOT NULL DEFAULT 6,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.game_puzzles ADD COLUMN IF NOT EXISTS active BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.game_puzzles ADD COLUMN IF NOT EXISTS metadata JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.game_puzzles ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Drop hint column if migrating from an older draft so answers are never exposed
ALTER TABLE public.game_puzzles DROP COLUMN IF EXISTS hint;

CREATE INDEX IF NOT EXISTS idx_game_puzzles_active_date ON public.game_puzzles(active, puzzle_date);

DROP TRIGGER IF EXISTS update_game_puzzles_updated_at ON public.game_puzzles;
CREATE TRIGGER update_game_puzzles_updated_at
    BEFORE UPDATE ON public.game_puzzles
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- Private table storing answer chains (never publicly readable via RLS)
CREATE TABLE IF NOT EXISTS public.game_puzzle_solutions (
    puzzle_id UUID PRIMARY KEY REFERENCES public.game_puzzles(id) ON DELETE CASCADE,
    solution_chain TEXT[] NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_game_puzzle_solutions_updated_at ON public.game_puzzle_solutions;
CREATE TRIGGER update_game_puzzle_solutions_updated_at
    BEFORE UPDATE ON public.game_puzzle_solutions
    FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
