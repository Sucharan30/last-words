import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { data, error: dbErr } = await db
    .from('story_submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });

  // Generate short-lived signed URLs for private submission attachments
  const enriched = await Promise.all(
    (data || []).map(async (sub) => {
      const paths: string[] = Array.isArray(sub.attachment_paths) ? sub.attachment_paths : [];
      const signedUrls: string[] = [];

      for (const path of paths) {
        const { data: signed } = await db.storage
          .from('private-submissions')
          .createSignedUrl(path, 600);
        if (signed?.signedUrl) {
          signedUrls.push(signed.signedUrl);
        }
      }

      return {
        ...sub,
        signed_attachment_urls: signedUrls,
      };
    })
  );

  return NextResponse.json({ submissions: enriched });
}

export async function PATCH(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  const { id, status, admin_notes, publishToArchive } = body || {};

  if (!id) {
    return NextResponse.json({ error: 'Submission ID is required.' }, { status: 400 });
  }

  // If publishing directly to public archive stories
  if (publishToArchive) {
    const { data: sub, error: fetchErr } = await db
      .from('story_submissions')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchErr || !sub) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }

    let publicImageUrl: string | null = null;
    const attachmentPaths: string[] = Array.isArray(sub.attachment_paths) ? sub.attachment_paths : [];

    // Promote first image attachment to public-heritage-media when publishing
    if (attachmentPaths.length > 0) {
      const firstPath = attachmentPaths[0];
      if (!firstPath.endsWith('.pdf')) {
        const { data: downloaded } = await db.storage
          .from('private-submissions')
          .download(firstPath);

        if (downloaded) {
          const filename = firstPath.split('/').pop() || `${Date.now()}.jpg`;
          const publicPath = `stories/${filename}`;
          const arrayBuf = await downloaded.arrayBuffer();
          const { error: copyErr } = await db.storage
            .from('public-heritage-media')
            .upload(publicPath, arrayBuf, {
              contentType: downloaded.type || 'image/jpeg',
              upsert: true,
            });
          if (!copyErr) {
            const { data: pubUrl } = db.storage
              .from('public-heritage-media')
              .getPublicUrl(publicPath);
            publicImageUrl = pubUrl.publicUrl;
          }
        }
      }
    }

    const slugBase = String(sub.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = `${slugBase}-${Date.now().toString().slice(-4)}`;

    const { data: createdStory, error: storyErr } = await db
      .from('stories')
      .insert([
        {
          title: sub.title,
          slug,
          short_description: String(sub.story_content).slice(0, 180),
          content: sub.story_content,
          contributor_name: sub.display_name_consent ? sub.contributor_name : 'Community Member',
          display_contributor_name: Boolean(sub.display_name_consent),
          tradition_slug: sub.related_tradition_slug || null,
          featured_image: publicImageUrl,
          published: true,
          featured: false,
          archived: false,
          published_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (storyErr || !createdStory) {
      return NextResponse.json({ error: storyErr?.message || 'Failed to publish story.' }, { status: 500 });
    }

    const { data: updatedSub, error: updErr } = await db
      .from('story_submissions')
      .update({
        status: 'published',
        published_story_id: createdStory.id,
        admin_notes: admin_notes ?? sub.admin_notes,
      })
      .eq('id', id)
      .select()
      .single();

    if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 });
    return NextResponse.json({ submission: updatedSub, publishedStory: createdStory });
  }

  const updates: Record<string, unknown> = {};
  if (status) updates.status = status;
  if (admin_notes !== undefined) updates.admin_notes = admin_notes;

  const { data, error: updErr } = await db
    .from('story_submissions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 });
  return NextResponse.json({ submission: data });
}
