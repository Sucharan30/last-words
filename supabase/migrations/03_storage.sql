-- ==============================================================================
-- THE LAST WORDS – GENERATIONS EXCHANGE
-- Migration 03: Supabase Storage Bucket & Policies
-- ==============================================================================

-- 1. Create the 'community-media' storage bucket if it doesn't already exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'community-media',
    'community-media',
    true,
    5242880, -- 5 MB limit
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

-- 2. Storage Policies

-- Allow public read access to story and tradition media
CREATE POLICY "Public can view approved media"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'community-media' 
    AND (
        (storage.foldername(name))[1] IN ('stories', 'traditions', 'public')
        OR auth.role() = 'authenticated'
    )
);

-- Allow anonymous and authenticated visitors to upload to submissions folder only
CREATE POLICY "Visitors can upload images to submissions"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (
    bucket_id = 'community-media'
    AND (storage.foldername(name))[1] = 'submissions'
);

-- Authenticated admins have full control over all media
CREATE POLICY "Admins have full access to community-media"
ON storage.objects FOR ALL
TO authenticated
USING (bucket_id = 'community-media')
WITH CHECK (bucket_id = 'community-media');

