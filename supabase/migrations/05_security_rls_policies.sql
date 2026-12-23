-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Migration 05: Row Level Security (RLS) & Role-Based Admin Authorization
-- ==============================================================================

-- Secure helper function verifying whether the current authenticated user
-- is registered as an administrator in public.admin_users.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admin_users
        WHERE user_id = auth.uid()
          AND role IN ('admin', 'editor')
    );
$$;

-- Enable RLS on every table
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.educational_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.traditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_traditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_puzzles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_puzzle_solutions ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- ADMIN_USERS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins can view admin roster" ON public.admin_users;
CREATE POLICY "Admins can view admin roster"
    ON public.admin_users FOR SELECT
    TO authenticated
    USING (user_id = auth.uid() OR public.is_admin());

-- ------------------------------------------------------------------------------
-- EDUCATIONAL_TOPICS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view published topics" ON public.educational_topics;
CREATE POLICY "Public can view published topics"
    ON public.educational_topics FOR SELECT
    USING (published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage educational topics" ON public.educational_topics;
CREATE POLICY "Admins can manage educational topics"
    ON public.educational_topics FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- CATEGORIES POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public categories are viewable by everyone" ON public.categories;
CREATE POLICY "Public categories are viewable by everyone"
    ON public.categories FOR SELECT
    USING (TRUE);

DROP POLICY IF EXISTS "Admins can manage categories" ON public.categories;
CREATE POLICY "Admins can manage categories"
    ON public.categories FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- TRADITIONS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public traditions are viewable by everyone" ON public.traditions;
CREATE POLICY "Public traditions are viewable by everyone"
    ON public.traditions FOR SELECT
    USING (published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage traditions" ON public.traditions;
CREATE POLICY "Admins can manage traditions"
    ON public.traditions FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- STORIES POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Published stories are viewable by everyone" ON public.stories;
CREATE POLICY "Published stories are viewable by everyone"
    ON public.stories FOR SELECT
    USING ((published = TRUE AND archived = FALSE) OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage stories" ON public.stories;
CREATE POLICY "Admins can manage stories"
    ON public.stories FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- STORY_TRADITIONS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view story tradition links for published stories" ON public.story_traditions;
CREATE POLICY "Public can view story tradition links for published stories"
    ON public.story_traditions FOR SELECT
    USING (
        public.is_admin() OR EXISTS (
            SELECT 1 FROM public.stories s
            WHERE s.id = story_id AND s.published = TRUE AND s.archived = FALSE
        )
    );

DROP POLICY IF EXISTS "Admins can manage story tradition links" ON public.story_traditions;
CREATE POLICY "Admins can manage story tradition links"
    ON public.story_traditions FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- STORY_MEDIA POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Story media viewable by everyone" ON public.story_media;
CREATE POLICY "Story media viewable by everyone"
    ON public.story_media FOR SELECT
    USING (
        public.is_admin()
        OR (story_id IS NOT NULL AND EXISTS (
            SELECT 1 FROM public.stories s
            WHERE s.id = story_id AND s.published = TRUE AND s.archived = FALSE
        ))
        OR (tradition_id IS NOT NULL AND EXISTS (
            SELECT 1 FROM public.traditions t
            WHERE t.id = tradition_id AND t.published = TRUE
        ))
    );

DROP POLICY IF EXISTS "Admins can manage story media" ON public.story_media;
CREATE POLICY "Admins can manage story media"
    ON public.story_media FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- STORY_SUBMISSIONS POLICIES
-- Public can ONLY insert pending consented stories; cannot read, update, or delete.
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Anyone can submit a pending story" ON public.story_submissions;
CREATE POLICY "Anyone can submit a pending story"
    ON public.story_submissions FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        status = 'pending'
        AND consent_given = TRUE
        AND char_length(trim(title)) > 0
        AND char_length(trim(story_content)) > 0
    );

DROP POLICY IF EXISTS "Admins can read all submissions" ON public.story_submissions;
CREATE POLICY "Admins can read all submissions"
    ON public.story_submissions FOR SELECT
    TO authenticated
    USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update submissions" ON public.story_submissions;
CREATE POLICY "Admins can update submissions"
    ON public.story_submissions FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete submissions" ON public.story_submissions;
CREATE POLICY "Admins can delete submissions"
    ON public.story_submissions FOR DELETE
    TO authenticated
    USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- GAME_PUZZLES & PRIVATE SOLUTIONS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view active game puzzles" ON public.game_puzzles;
CREATE POLICY "Public can view active game puzzles"
    ON public.game_puzzles FOR SELECT
    USING (active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage game puzzles" ON public.game_puzzles;
CREATE POLICY "Admins can manage game puzzles"
    ON public.game_puzzles FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Only admins can access puzzle solutions" ON public.game_puzzle_solutions;
CREATE POLICY "Only admins can access puzzle solutions"
    ON public.game_puzzle_solutions FOR ALL
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());
