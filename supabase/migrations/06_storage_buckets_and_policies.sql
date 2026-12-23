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
