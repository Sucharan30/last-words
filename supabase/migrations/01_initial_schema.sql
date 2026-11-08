-- ==============================================================================
-- THE LAST WORDS – GENERATIONS EXCHANGE
-- Migration 01: Initial Database Foundation & Tables
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for category slugs
CREATE INDEX IF NOT EXISTS idx_categories_slug ON public.categories(slug);

-- 2. TRADITIONS TABLE
CREATE TABLE IF NOT EXISTS public.traditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    subtitle VARCHAR(255),
    description TEXT NOT NULL,
    content TEXT NOT NULL,
    historical_significance TEXT,
    key_elements TEXT[],
    image_url TEXT NOT NULL,
    category VARCHAR(50) NOT NULL DEFAULT 'ceremonies',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for traditions
CREATE INDEX IF NOT EXISTS idx_traditions_slug ON public.traditions(slug);
CREATE INDEX IF NOT EXISTS idx_traditions_category ON public.traditions(category);

-- 3. STORIES TABLE
CREATE TABLE IF NOT EXISTS public.stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    short_description TEXT NOT NULL,
    content TEXT NOT NULL,
    contributor_name VARCHAR(150) NOT NULL,
    contributor_age VARCHAR(50),
    contributor_location VARCHAR(150),
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    tradition_slug VARCHAR(255),
    featured_image TEXT NOT NULL,
    video_url TEXT,
    audio_url TEXT,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for stories
CREATE INDEX IF NOT EXISTS idx_stories_slug ON public.stories(slug);
CREATE INDEX IF NOT EXISTS idx_stories_published ON public.stories(published);
CREATE INDEX IF NOT EXISTS idx_stories_featured ON public.stories(featured);
CREATE INDEX IF NOT EXISTS idx_stories_category_id ON public.stories(category_id);
CREATE INDEX IF NOT EXISTS idx_stories_tradition_slug ON public.stories(tradition_slug);

-- 4. STORY MEDIA TABLE
CREATE TABLE IF NOT EXISTS public.story_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID NOT NULL REFERENCES public.stories(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    file_type VARCHAR(20) NOT NULL CHECK (file_type IN ('image', 'video', 'audio', 'document')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_story_media_story_id ON public.story_media(story_id);

-- 5. VISITOR SUBMISSIONS TABLE (PENDING BY DEFAULT)
CREATE TABLE IF NOT EXISTS public.submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contributor_name VARCHAR(150) NOT NULL DEFAULT 'Anonymous',
    email VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    story_content TEXT NOT NULL,
    category VARCHAR(100),
    image_url TEXT,
    consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for submission status
CREATE INDEX IF NOT EXISTS idx_submissions_status ON public.submissions(status);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON public.submissions(created_at DESC);

-- 6. GAME PUZZLES TABLE (DAILY PUZZLES)
CREATE TABLE IF NOT EXISTS public.game_puzzles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    puzzle_date DATE NOT NULL UNIQUE,
    starting_word VARCHAR(4) NOT NULL,
    target_word VARCHAR(4) NOT NULL DEFAULT 'FIRE',
    difficulty VARCHAR(20) DEFAULT 'moderate' CHECK (difficulty IN ('beginner', 'moderate', 'challenging')),
    min_steps INTEGER DEFAULT 4,
    hint TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_game_puzzles_puzzle_date ON public.game_puzzles(puzzle_date);

-- Trigger to auto-update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_traditions_updated_at BEFORE UPDATE ON public.traditions FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_stories_updated_at BEFORE UPDATE ON public.stories FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_submissions_updated_at BEFORE UPDATE ON public.submissions FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

