-- ==============================================================================
-- THE LAST WORDS – GENERATIONS EXCHANGE
-- Migration 02: Row Level Security (RLS) Policies
-- ==============================================================================

-- 1. Enable RLS on all tables
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.traditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_puzzles ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- CATEGORIES POLICIES
-- -----------------------------------------------------------------------------
-- Public can view categories
CREATE POLICY "Public categories are viewable by everyone" 
ON public.categories FOR SELECT 
USING (true);

-- Authenticated admins can manage categories
CREATE POLICY "Admins can insert categories" 
ON public.categories FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Admins can update categories" 
ON public.categories FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Admins can delete categories" 
ON public.categories FOR DELETE 
TO authenticated 
USING (true);

-- -----------------------------------------------------------------------------
-- TRADITIONS POLICIES
-- -----------------------------------------------------------------------------
-- Public can view all traditions
CREATE POLICY "Public traditions are viewable by everyone" 
ON public.traditions FOR SELECT 
USING (true);

-- Authenticated admins can manage traditions
CREATE POLICY "Admins can insert traditions" 
ON public.traditions FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Admins can update traditions" 
ON public.traditions FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Admins can delete traditions" 
ON public.traditions FOR DELETE 
TO authenticated 
USING (true);

-- -----------------------------------------------------------------------------
-- STORIES POLICIES
-- -----------------------------------------------------------------------------
-- Public visitors can only view published stories
CREATE POLICY "Published stories are viewable by everyone" 
ON public.stories FOR SELECT 
USING (published = true OR auth.role() = 'authenticated');

-- Authenticated admins can manage all stories
CREATE POLICY "Admins can insert stories" 
ON public.stories FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Admins can update stories" 
ON public.stories FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Admins can delete stories" 
ON public.stories FOR DELETE 
TO authenticated 
USING (true);

-- -----------------------------------------------------------------------------
-- STORY MEDIA POLICIES
-- -----------------------------------------------------------------------------
CREATE POLICY "Story media viewable by everyone" 
ON public.story_media FOR SELECT 
USING (true);

CREATE POLICY "Admins can insert story media" 
ON public.story_media FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Admins can delete story media" 
ON public.story_media FOR DELETE 
TO authenticated 
USING (true);

-- -----------------------------------------------------------------------------
-- SUBMISSIONS POLICIES
-- -----------------------------------------------------------------------------
-- Anyone (public anonymous) can insert a submission with pending status
CREATE POLICY "Anyone can submit a story" 
ON public.submissions FOR INSERT 
TO anon, authenticated
WITH CHECK (
    status = 'pending' AND 
    consent_given = true AND 
    title IS NOT NULL AND 
    story_content IS NOT NULL
);

-- Only authenticated admins can view submissions
CREATE POLICY "Only admins can view submissions" 
ON public.submissions FOR SELECT 
TO authenticated 
USING (true);

-- Only authenticated admins can update submission status or notes
CREATE POLICY "Only admins can update submissions" 
ON public.submissions FOR UPDATE 
TO authenticated 
USING (true);

-- Only authenticated admins can delete submissions
CREATE POLICY "Only admins can delete submissions" 
ON public.submissions FOR DELETE 
TO authenticated 
USING (true);

-- -----------------------------------------------------------------------------
-- GAME PUZZLES POLICIES
-- -----------------------------------------------------------------------------
-- Public can view puzzles
CREATE POLICY "Public can view game puzzles" 
ON public.game_puzzles FOR SELECT 
USING (true);

-- Admins can manage game puzzles
CREATE POLICY "Admins can insert game puzzles" 
ON public.game_puzzles FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Admins can update game puzzles" 
ON public.game_puzzles FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Admins can delete game puzzles" 
ON public.game_puzzles FOR DELETE 
TO authenticated 
USING (true);

