-- >>> START OF supabase/migrations/04_archive_expansion_schema.sql >>>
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

-- <<< END OF supabase/migrations/04_archive_expansion_schema.sql <<<

-- >>> START OF supabase/migrations/05_security_rls_policies.sql >>>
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

-- <<< END OF supabase/migrations/05_security_rls_policies.sql <<<

-- >>> START OF supabase/migrations/06_storage_buckets_and_policies.sql >>>
-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Migration 06: Storage Buckets (Public Approved Media vs Private Submissions)
-- ==============================================================================

-- 1. Public bucket ONLY for approved, published archive content
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'public-heritage-media',
    'public-heritage-media',
    TRUE,
    10485760, -- 10 MB limit
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'audio/mpeg', 'audio/mp4', 'video/mp4', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
    public = TRUE,
    file_size_limit = 10485760,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'audio/mpeg', 'audio/mp4', 'video/mp4', 'application/pdf'];

-- 2. Private bucket for pending visitor submissions and sensitive files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'private-submissions',
    'private-submissions',
    FALSE,
    5242880, -- 5 MB limit
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
    public = FALSE,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

-- ------------------------------------------------------------------------------
-- Storage Object Policies
-- ------------------------------------------------------------------------------

-- Public read access ONLY for public-heritage-media
DROP POLICY IF EXISTS "Public read for published heritage media" ON storage.objects;
CREATE POLICY "Public read for published heritage media"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'public-heritage-media');

-- Admins have full upload/update/delete access to public-heritage-media
DROP POLICY IF EXISTS "Admins manage published heritage media" ON storage.objects;
CREATE POLICY "Admins manage published heritage media"
    ON storage.objects FOR ALL
    TO authenticated
    USING (bucket_id = 'public-heritage-media' AND public.is_admin())
    WITH CHECK (bucket_id = 'public-heritage-media' AND public.is_admin());

-- Private submissions: only admins can read/manage directly via authenticated client
-- Anonymous visitors upload securely through the server-side /api/submissions route.
DROP POLICY IF EXISTS "Admins manage private submission attachments" ON storage.objects;
CREATE POLICY "Admins manage private submission attachments"
    ON storage.objects FOR ALL
    TO authenticated
    USING (bucket_id = 'private-submissions' AND public.is_admin())
    WITH CHECK (bucket_id = 'private-submissions' AND public.is_admin());

-- <<< END OF supabase/migrations/06_storage_buckets_and_policies.sql <<<

-- >>> START OF supabase/migrations/07_role_grants.sql >>>
-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Migration 07: Explicit Postgres Role Grants for anon and authenticated
-- Ensures RLS policies control row access cleanly regardless of how migrations ran.
-- ==============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public-readable tables (row visibility governed strictly by RLS)
GRANT SELECT ON public.educational_topics TO anon, authenticated;
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT SELECT ON public.traditions TO anon, authenticated;
GRANT SELECT ON public.stories TO anon, authenticated;
GRANT SELECT ON public.story_traditions TO anon, authenticated;
GRANT SELECT ON public.story_media TO anon, authenticated;
GRANT SELECT ON public.game_puzzles TO anon, authenticated;

-- Public submissions: anon can ONLY insert (cannot read, update, or delete)
REVOKE ALL ON public.story_submissions FROM anon;
GRANT INSERT ON public.story_submissions TO anon;

-- Private tables: anon has ZERO privileges
REVOKE ALL ON public.admin_users FROM anon;
REVOKE ALL ON public.game_puzzle_solutions FROM anon;

-- Authenticated role table grants (enforced strictly by public.is_admin() RLS)
GRANT SELECT ON public.admin_users TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.educational_topics TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.traditions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.stories TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.story_traditions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.story_media TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.story_submissions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.game_puzzles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.game_puzzle_solutions TO authenticated;

-- Ensure helper function is executable
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;

-- Service role grants for server-side admin/submission routes
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- <<< END OF supabase/migrations/07_role_grants.sql <<<

-- >>> START OF supabase/seed.sql >>>
-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Seed Data: Research-Backed Zoroastrian Educational Topics, Traditions & Puzzles
-- Note: Personal community stories are NOT fabricated here. Real stories are
-- added only when genuinely supplied and approved by Site Admin: Theia Ginwalla.
-- ==============================================================================

-- 1. Categories
INSERT INTO public.categories (id, name, slug, description) VALUES
('c1000000-0000-0000-0000-000000000001', 'Oral Histories and Elders', 'oral-histories', 'Recollections and lived memories shared by community elders'),
('c1000000-0000-0000-0000-000000000002', 'Ceremonies and Rites', 'ceremonies', 'Sacred milestones that mark a Zoroastrian life journey'),
('c1000000-0000-0000-0000-000000000003', 'Culinary Heritage', 'culinary', 'Family recipes, hospitality, and celebratory meals'),
('c1000000-0000-0000-0000-000000000004', 'Sacred Places and Architecture', 'sacred-places', 'Agiaries, Atash Behrams, and historic colonies'),
('c1000000-0000-0000-0000-000000000005', 'Community and Migration', 'community-migration', 'The historical journey from Persia to Gujarat and the global diaspora')
ON CONFLICT (slug) DO NOTHING;

-- 2. Educational Topics (Independent Belief & Philosophy Pages)
INSERT INTO public.educational_topics (slug, title, subtitle, short_description, content, source_references, display_order, published) VALUES
(
    'ahura-mazda',
    'Ahura Mazda',
    'The Wise Lord and Supreme Creator',
    'Ahura Mazda is the uncreated supreme deity of Zoroastrianism, embodying infinite wisdom, goodness, light, and cosmic order.',
    E'In Zoroastrian theology, Ahura Mazda (meaning "Wise Lord" in Avestan) is the uncreated creator and sustainer of the cosmos. Unlike deities associated with arbitrary wrath in many ancient traditions, Ahura Mazda is wholly good and incapable of creating evil or sorrow.\n\nThe universe was fashioned through Asha (truth and divine order) and is accompanied by the Amesha Spentas ("Bounteous Immortals"), divine attributes representing Good Mind (Vohu Manah), Best Righteousness (Asha Vahishta), Desirable Dominion (Khshathra Vairya), Devotion and Earth (Spenta Armaiti), Wholeness and Waters (Haurvatat), and Immortality and Plants (Ameretat).\n\nHistorians note that classifications of Zoroastrianism as the world''s oldest monotheistic religion remain a subject of academic discussion, as early Iranian traditions also feature dualistic cosmology and reverence for lesser beneficent beings (Yazatas). What is clear across scholarly sources is that Zarathustra centred devotion and moral responsibility on Ahura Mazda alone.',
    ARRAY['Encyclopaedia Britannica: Ahura Mazda & Zoroastrianism', 'Encyclopaedia Iranica: Ahura Mazda'],
    1,
    TRUE
),
(
    'zarathustra',
    'Prophet Zarathustra',
    'Composer of the Sacred Gathas',
    'Zarathustra (known in Greek as Zoroaster) was the ancient Iranian prophet whose poetic hymns transformed regional religion into an ethical faith.',
    E'Zarathustra (referred to in Greek classical sources as Zoroaster) was an ancient Iranian priest and spiritual reformer. While later classical traditions placed him around the sixth century BCE, modern linguistic analysis of the Gathas suggests a significantly earlier date, frequently placed in the second millennium BCE.\n\nHis seventeen poetic hymns, the Gathas, form the oldest and most sacred portion of the Avesta. In them, Zarathustra challenged existing polytheistic rituals and called upon individuals of every station to reflect critically with a clear mind and choose righteousness freely.\n\nIn Yasna 30.2, the prophet urges listeners to hear the best counsels with their ears, examine them with an illumined mind, and choose their path personally.',
    ARRAY['Encyclopaedia Britannica: Zoroaster', 'Encyclopaedia Iranica: Zoroaster', 'Avesta.org: Yasna 30'],
    2,
    TRUE
),
(
    'good-thoughts-words-deeds',
    'Good Thoughts, Good Words and Good Deeds',
    'Humata, Hukhta, Huvarshta',
    'The threefold ethical cornerstone guiding daily intention, truthful speech, and constructive action in the physical world.',
    E'The moral foundation of Zoroastrianism rests on an active triad known in Avestan as Humata (Good Thoughts), Hukhta (Good Words), and Huvarshta (Good Deeds).\n\nEthical life begins in the mind (Humata), where clarity, benevolence, and freedom from deceit take root. From good thoughts flows truthful, healing speech (Hukhta), as words carry moral weight in strengthening community trust. Finally, thought and speech must become tangible action (Huvarshta) through philanthropy, honesty, hospitality, and the care of living creation.\n\nZoroastrianism does not encourage withdrawal from society into ascetic isolation; instead, believers are called to improve the material world as active partners with the divine.',
    ARRAY['Encyclopaedia Britannica: Zoroastrianism Ethics', 'UNESCO Parzor Project'],
    3,
    TRUE
),
(
    'cosmic-truth',
    'Cosmic Truth and Righteousness',
    'Asha and Druj',
    'The fundamental cosmic and moral polarity between Asha (truth, order, harmony) and Druj (falsehood, deceit, chaos).',
    E'At the heart of Zoroastrian philosophy stands the concept of Asha (cognate with Vedic Sanskrit rta), signifying truth, righteousness, cosmic law, and structural harmony. Asha governs both the physical regularity of the seasons and the moral conscience of humanity.\n\nOpposing Asha is Druj, representing falsehood, deceit, and disorder. In Zoroastrian cosmology, creation is the arena in which the beneficent spirit (Spenta Mainyu) contends with the destructive mentality (Angra Mainyu).\n\nEvery individual exercises free will to align with Asha (becoming an ashavan, a champion of truth) or fall into Druj. Through truthful living across generations, humanity participates in Frashokereti, the ultimate renewal and healing of the world.',
    ARRAY['Encyclopaedia Britannica: Asha', 'Encyclopaedia Iranica: Asa'],
    4,
    TRUE
),
(
    'sacred-fire',
    'Fire and Its Significance',
    'Atash: Emblem of Divine Light',
    'Fire is not worshipped as an idol in Zoroastrianism; it serves as the purest physical symbol of Ahura Mazda''s wisdom and truth.',
    E'Visitors unfamiliar with Zoroastrianism sometimes misunderstand the role of fire in fire temples. Zoroastrians worship Ahura Mazda, not fire itself. Fire (Atash) and light are reverenced as the purest visible emblems of divine order, warmth, and truth.\n\nBecause flame reaches upward, dispels darkness, and refuses to be polluted without dying out, worshippers face consecrated fire during prayer as a focal point for inner reflection and purity.\n\nConsecrated fires exist in three liturgical grades: Atash Dadgah (hearth/local sanctuary fire), Atash Adaran (communal fire temple), and Atash Behram ("Fire of Victory"), the highest grade requiring sixteen distinct sources of fire purified through extensive prayer ceremonies. In India, the Iranshah Atash Behram in Udvada has been kept burning continuously for centuries as a living link to the community''s early settlement in Gujarat.',
    ARRAY['Encyclopaedia Britannica: Atash', 'UNESCO Parzor Project: Sacred Fire Temples'],
    5,
    TRUE
),
(
    'avesta-scriptures',
    'The Avesta Scriptures',
    'Sacred Texts Preserved Across Millennia',
    'The canonical religious texts of Zoroastrianism, encompassing the ancient Gathas, liturgical Yasna, devotional Yashts, and daily Khordeh Avesta.',
    E'The Avesta is the primary collection of sacred Zoroastrian texts, composed in Avestan, an ancient eastern Iranian language closely related to Vedic Sanskrit.\n\nFor centuries, priests preserved the sacred hymns through rigorous oral memorisation before codifying them in writing during the Sasanian era. Surviving sections include the Yasna (72 chapters of primary liturgy containing Zarathustra''s Gathas), the Yashts (devotional hymns to divine attributes and natural forces), the Visperad, the Vendidad, and the Khordeh Avesta ("Smaller Avesta"), used daily by laypeople for personal prayers such as the Ashem Vohu and Yatha Ahu Vairyo.',
    ARRAY['Encyclopaedia Britannica: Avesta', 'Avesta.org: Zoroastrian Archives'],
    6,
    TRUE
),
(
    'sanctity-of-nature',
    'Sanctity of Nature',
    'Stewardship of Earth, Water and Life',
    'Reverence for the natural elements, prohibiting the pollution of running waters, earth, fire, and living ecosystems.',
    E'Zoroastrianism places exceptional spiritual value on the physical world. Because Ahura Mazda created the sky, waters, earth, plants, animals, and humanity as good creations, harming or polluting the natural environment is regarded as a moral and spiritual offence.\n\nTraditional practices emphasise keeping fire, running streams, and fertile soil unpolluted, and seasonal communal festivals called Gahambars celebrate the six stages of physical creation alongside community solidarity.',
    ARRAY['Encyclopaedia Iranica: Environmental Ethics', 'UNESCO Parzor Project'],
    7,
    TRUE
),
(
    'faravahar-symbolism',
    'The Faravahar Symbol',
    'Iconography of Divine Glory and Choice',
    'An ancient winged emblem associated with the guardian spirit (Fravashi) and the threefold ethical path of Zoroastrian life.',
    E'Carved on monumental stone reliefs at Persepolis and displayed at Zoroastrian fire temples and community centres, the Faravahar (or Fravahar) is widely recognised as an emblem of Zoroastrian identity and Iranian heritage.\n\nIn modern community interpretation, the central figure reflects mature wisdom, the three tiers of feathers on each wing represent Good Thoughts, Good Words, and Good Deeds, the central ring symbolises eternity and loyalty to promises, and the two lower flowing ribbons remind observers to choose the constructive path over the destructive one.',
    ARRAY['Encyclopaedia Iranica: Fravasi', 'British Museum / Persepolis Relief Studies'],
    8,
    TRUE
)
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    subtitle = EXCLUDED.subtitle,
    short_description = EXCLUDED.short_description,
    content = EXCLUDED.content,
    source_references = EXCLUDED.source_references,
    display_order = EXCLUDED.display_order,
    published = EXCLUDED.published;

-- 3. Traditions (Research-Grounded Cultural Archive; image_url left NULL until authentic photos supplied)
INSERT INTO public.traditions (id, title, slug, subtitle, description, content, historical_significance, key_elements, related_traditions, image_url, category, display_order, published) VALUES
(
    'd1000000-0000-0000-0000-000000000001',
    'Navjote Ceremony',
    'navjote',
    'Sacred Initiation into the Zoroastrian Fold',
    'The formal initiation of a Zoroastrian child, commonly between the ages of seven and twelve, marking personal moral responsibility.',
    E'The Navjote (from "nav" meaning new and "zote" meaning one who offers prayers) is the formal spiritual initiation of a Zoroastrian child into the community of faith.\n\nFollowing a ritual purification bath (Nahan), the officiating priest (Mobed) guides the child through prayers before investing them with two sacred garments: the Sudreh, a fine white cotton undershirt featuring a small chest pocket (gireban) symbolising a repository for good deeds, and the Kusti, a sacred cord woven from seventy-two strands of lamb''s wool representing the seventy-two chapters of the Yasna.\n\nTied three times around the waist with four knots while reciting the Kusti prayers, the ceremony affirms the young person''s conscious commitment to Good Thoughts, Good Words, and Good Deeds.',
    'Preserved continuously across centuries of migration from Persia to Gujarat, the Navjote serves as a shared spiritual milestone across Parsi and Iranian Zoroastrian families worldwide.',
    ARRAY['Sudreh (white cotton undershirt with gireban)', 'Kusti (72-strand lamb wool cord)', 'Nahan (ritual purification bath)', 'Din no Kalmo confession of faith', 'Sagan blessings and rose petals'],
    ARRAY['sacred-fire', 'lagan'],
    NULL,
    'ceremonies',
    1,
    TRUE
),
(
    'd1000000-0000-0000-0000-000000000002',
    'Jamshedi Navroz and Pateti',
    'navroz',
    'Vernal Equinox New Year and Spiritual Renewal',
    'Celebrated on the spring equinox, Navroz honours cosmic renewal, family reconciliation, and gratitude for creation.',
    E'Navroz ("New Day") falls on the vernal equinox around 21 March, marking the astronomical balance of day and night and the arrival of spring. In Parsi tradition, Jamshedi Navroz recalls the legendary Persian ruler Jamshed.\n\nPreceded by Pateti, a day set aside for introspection and repentance, Navroz morning begins by cleaning doorways, drawing auspicious chalk patterns (rangoli), hanging fragrant floral torans, and preparing a ceremonial silver tray (Ses) with rosewater, raw rice, sweets, and fresh greenery.\n\nFamilies visit the Agiary to offer dry sandalwood to the sacred fire before gathering for festive meals and greeting neighbours with "Navroz Mubarak."',
    'Inscribed on UNESCO''s Representative List of the Intangible Cultural Heritage of Humanity, Navroz connects the Parsi diaspora with ancient Iranian and Central Asian spring traditions.',
    ARRAY['Silver Ses ceremonial tray', 'Gulabdani (rosewater sprinkler)', 'Threshold chalk patterns and flower torans', 'Agiary visit with sandalwood', 'Ravo and Falooda festive dishes'],
    ARRAY['gahambars', 'culinary-traditions'],
    NULL,
    'festivals',
    2,
    TRUE
),
(
    'd1000000-0000-0000-0000-000000000003',
    'Lagan: Parsi Wedding Traditions',
    'lagan',
    'Sacred Vows, Cultural Synthesis and Blessings',
    'A Parsi wedding blends ancient Avestan and Pazand benedictions with joyous customs shaped over centuries in Gujarat.',
    E'Traditional Parsi weddings (Lagan) are customarily held at dusk in open community courtyards (Baugs), reflecting long-standing customs established after settlement in Gujarat.\n\nPreparations begin with welcoming rituals such as Achhu Michhu, in which elder family members circle the bride and groom with symbolic items to ward off ill fortune. During the central ceremony, the couple initially sit facing one another with a white cloth curtain (Parda) held between them while priests chant blessings and encircle them seven times with white cotton thread.\n\nWhen the curtain drops, the couple shower one another with rice grains in good-humoured celebration, followed by the solemn Ashirwad benedictions in Pazand and Sanskrit and a communal feast often served on banana leaves.',
    'Parsi wedding ceremonies illustrate peaceful cultural synthesis, combining ancient Iranian liturgical prayers with regional Gujarati hospitality and symbolism.',
    ARRAY['Achhu Michhu blessing ritual', 'Parda (white divider curtain)', 'Sevenfold white thread circling', 'Ashirwad benedictions', 'Traditional community feast'],
    ARRAY['navjote', 'culinary-traditions'],
    NULL,
    'ceremonies',
    3,
    TRUE
),
(
    'd1000000-0000-0000-0000-000000000004',
    'Atash: The Eternal Sacred Fire',
    'sacred-fire',
    'Consecrated Light in Zoroastrian Worship',
    'Inside Agiaries and Atash Behrams, consecrated fire is tended continuously by ordained priests as the living emblem of divine truth.',
    E'Fire temples are classified into three consecrated grades: Atash Dadgah, Atash Adaran, and Atash Behram ("Fire of Victory"). Consecrating an Atash Behram requires gathering and purifying fires from sixteen distinct sources through prolonged liturgical prayers.\n\nInside the inner sanctum (Keblah), the fire rests in a large silver or bronze urn (Afarghan) tended by white-robed Mobeds wearing a cloth veil (Padan) over the mouth and nose so breath does not diminish ritual purity. Five times daily, at the change of each Gah (watch of the day), the priest performs the Boe ceremony, tolling the sanctuary bell and offering dry sandalwood (sukhad) and frankincense (loban).',
    'The Iranshah Atash Behram in Udvada, Gujarat, remains one of the most revered pilgrimage centres for Parsis worldwide, symbolising continuity since the early settlement in Sanjan.',
    ARRAY['Afarghan (consecrated fire urn)', 'Sukhad and Loban offerings', 'Padan (priestly mouth veil)', 'Boe ceremony across the five Gahs', 'Kusti prayers before entering'],
    ARRAY['navjote'],
    NULL,
    'prayers',
    4,
    TRUE
),
(
    'd1000000-0000-0000-0000-000000000005',
    'Gahambars: Seasonal Feasts of Unity',
    'gahambars',
    'Six Primordial Creations and Communal Equality',
    'Six seasonal festivals commemorating Ahura Mazda''s creations, centred on egalitarian shared meals and collective prayers.',
    E'Gahambars are six five-day seasonal festivals spaced across the Zoroastrian calendar, honouring the creation of the heavens, waters, earth, plants, animals, and humanity.\n\nA defining feature of the Gahambar is its spirit of social equality: community members regardless of wealth sit side by side to recite Afrinagan prayers of gratitude and share a communal meal prepared together.',
    'Historically, Gahambars functioned as an important communal anchor in Gujarat and Bombay, strengthening mutual support and generosity across Parsi settlements.',
    ARRAY['Six seasonal creation observances', 'Egalitarian communal seating', 'Afrinagan prayers of thanksgiving', 'Shared community food preparation'],
    ARRAY['navroz', 'culinary-traditions'],
    NULL,
    'festivals',
    5,
    TRUE
),
(
    'd1000000-0000-0000-0000-000000000006',
    'Parsi Culinary Heritage',
    'culinary-heritage',
    'Sweet, Sour and Spicy Harmony',
    'A distinctive culinary tradition uniting Persian ingredients such as dried fruits, nuts and vinegars with Gujarati spices and coastal seafood.',
    E'Parsi cuisine reflects centuries of cultural exchange between Iran and western India, celebrated for its balance of khatu-meethu-teekhu (sour, sweet, and spicy notes).\n\nSignature dishes include Dhansak, a slow-cooked lentil and vegetable stew traditionally served with caramelised brown rice and spiced cutlets; Patra ni Machhi, pomfret fillets coated in fresh green coconut and herb chutney and steamed in banana leaves; Sali Boti, rich stew garnished with crisp straw potatoes; and Lagan nu Custard, baked milk pudding scented with nutmeg and cardamom.',
    'Culinary traditions serve as a living archive of migration and adaptation, passed down in family kitchens across Gujarat, Mumbai, and the worldwide diaspora.',
    ARRAY['Dhansak with caramelised brown rice', 'Patra ni Machhi steamed in banana leaves', 'Sali Boti with crisp potato straws', 'Lagan nu Custard', 'Brewed sugarcane vinegar'],
    ARRAY['navroz', 'lagan'],
    NULL,
    'food',
    6,
    TRUE
)
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    subtitle = EXCLUDED.subtitle,
    description = EXCLUDED.description,
    content = EXCLUDED.content,
    historical_significance = EXCLUDED.historical_significance,
    key_elements = EXCLUDED.key_elements,
    related_traditions = EXCLUDED.related_traditions,
    category = EXCLUDED.category,
    display_order = EXCLUDED.display_order,
    published = EXCLUDED.published;

-- 4. Challenging Word Ladder Puzzles (0 pre-matched positions with FIRE, 5-8 steps, branching paths)
-- Public metadata only in game_puzzles; solutions isolated in private game_puzzle_solutions
WITH inserted_puzzles AS (
    INSERT INTO public.game_puzzles (id, puzzle_date, starting_word, target_word, difficulty, min_steps, active, metadata) VALUES
    ('a1000000-0000-0000-0000-000000000001', '2026-12-22', 'CLAY', 'FIRE', 'challenging', 8, TRUE, '{"theme": "Earth to Flame"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000002', '2026-12-23', 'SHIP', 'FIRE', 'challenging', 7, TRUE, '{"theme": "Sea Voyage"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000003', '2026-12-24', 'STAR', 'FIRE', 'challenging', 7, TRUE, '{"theme": "Celestial Light"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000004', '2026-12-25', 'SWIM', 'FIRE', 'challenging', 8, TRUE, '{"theme": "Across the Waters"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000005', '2026-12-26', 'CRAB', 'FIRE', 'challenging', 8, TRUE, '{"theme": "Coastal Shores"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000006', '2026-12-27', 'GLOW', 'FIRE', 'moderate', 7, TRUE, '{"theme": "Warmth and Radiance"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000007', '2026-12-28', 'SOUL', 'FIRE', 'moderate', 6, TRUE, '{"theme": "Inner Spark"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000008', '2026-12-29', 'SNOW', 'FIRE', 'moderate', 6, TRUE, '{"theme": "Winter to Hearth"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000009', '2026-12-30', 'PLAY', 'FIRE', 'moderate', 7, TRUE, '{"theme": "Word Craft"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000010', '2026-12-31', 'DRAG', 'FIRE', 'challenging', 8, TRUE, '{"theme": "Long Crossing"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000011', '2027-01-01', 'BOOK', 'FIRE', 'moderate', 5, TRUE, '{"theme": "Wisdom and Light"}'::jsonb),
    ('a1000000-0000-0000-0000-000000000012', '2027-01-02', 'SEED', 'FIRE', 'moderate', 5, TRUE, '{"theme": "Living Growth"}'::jsonb)
    ON CONFLICT (puzzle_date) DO UPDATE SET
        starting_word = EXCLUDED.starting_word,
        target_word = EXCLUDED.target_word,
        difficulty = EXCLUDED.difficulty,
        min_steps = EXCLUDED.min_steps,
        active = EXCLUDED.active,
        metadata = EXCLUDED.metadata
    RETURNING id, starting_word
)
INSERT INTO public.game_puzzle_solutions (puzzle_id, solution_chain)
SELECT id,
    CASE starting_word
        WHEN 'CLAY' THEN ARRAY['CLAY','PLAY','PLAT','PEAT','PERT','PART','PARE','FARE','FIRE']
        WHEN 'SHIP' THEN ARRAY['SHIP','WHIP','WHIT','WAIT','WART','WARE','FARE','FIRE']
        WHEN 'STAR' THEN ARRAY['STAR','SEAR','SEAL','SELL','FELL','FILL','FILE','FIRE']
        WHEN 'SWIM' THEN ARRAY['SWIM','SHIM','WHIM','WHIT','WAIT','WART','WARE','FARE','FIRE']
        WHEN 'CRAB' THEN ARRAY['CRAB','GRAB','GRAD','GOAD','GOLD','FOLD','FORD','FORE','FIRE']
        WHEN 'GLOW' THEN ARRAY['GLOW','BLOW','BLOT','BOOT','FOOT','FORT','FORE','FIRE']
        WHEN 'SOUL' THEN ARRAY['SOUL','FOUL','FOAL','FOAM','FORM','FIRM','FIRE']
        WHEN 'SNOW' THEN ARRAY['SNOW','SNOT','SOOT','FOOT','FORT','FORE','FIRE']
        WHEN 'PLAY' THEN ARRAY['PLAY','PLAT','PEAT','PERT','PART','PARE','FARE','FIRE']
        WHEN 'DRAG' THEN ARRAY['DRAG','BRAG','BRAT','BOAT','BOLT','BOLE','BILE','FILE','FIRE']
        WHEN 'BOOK' THEN ARRAY['BOOK','BOON','BORN','BORE','FORE','FIRE']
        WHEN 'SEED' THEN ARRAY['SEED','FEED','FEND','FIND','FINE','FIRE']
    END
FROM inserted_puzzles
ON CONFLICT (puzzle_id) DO UPDATE SET
    solution_chain = EXCLUDED.solution_chain;

-- <<< END OF supabase/seed.sql <<<

