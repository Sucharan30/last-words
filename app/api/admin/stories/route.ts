import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { data, error: dbErr } = await db
    .from('stories')
    .select('*, category:categories(*)')
    .order('created_at', { ascending: false });

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ stories: data || [] });
}

export async function POST(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  const title = String(body.title || '').trim();
  const content = String(body.content || '').trim();

  if (!title || !content) {
    return NextResponse.json({ error: 'Title and story content are required.' }, { status: 400 });
  }

  const baseSlug =
    String(body.slug || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-') ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

  const published = body.published === true;
  const { data: story, error: dbErr } = await db
    .from('stories')
    .insert([
      {
        title,
        slug,
        short_description: body.short_description || content.slice(0, 180),
        content,
        contributor_name: body.contributor_name || 'Community Member',
        display_contributor_name: body.display_contributor_name !== false,
        contributor_age: body.contributor_age || null,
        contributor_location: body.contributor_location || null,
        category_id: body.category_id || null,
        tradition_slug: body.tradition_slug || null,
        featured_image: body.featured_image || null,
        video_url: body.video_url || null,
        audio_url: body.audio_url || null,
        published,
        featured: body.featured === true,
        archived: body.archived === true,
        published_at: published ? new Date().toISOString() : null,
      },
    ])
    .select()
    .single();

  if (dbErr || !story) {
    return NextResponse.json({ error: dbErr?.message || 'Unable to save story.' }, { status: 500 });
  }

  if (Array.isArray(body.tradition_ids) && body.tradition_ids.length > 0) {
    await db.from('story_traditions').insert(
      body.tradition_ids.map((tid: string) => ({ story_id: story.id, tradition_id: tid }))
    );
  }

  return NextResponse.json({ story }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Story ID is required.' }, { status: 400 });

  const updates: Record<string, unknown> = {};
  for (const key of [
    'title',
    'short_description',
    'content',
    'contributor_name',
    'display_contributor_name',
    'contributor_age',
    'contributor_location',
    'category_id',
    'tradition_slug',
    'featured_image',
    'video_url',
    'audio_url',
    'published',
    'featured',
    'archived',
  ]) {
    if (key in body) updates[key] = body[key];
  }

  if (body.published === true && !body.published_at) {
    updates.published_at = new Date().toISOString();
  }

  const { data, error: dbErr } = await db
    .from('stories')
    .update(updates)
    .eq('id', body.id)
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ story: data });
}

export async function DELETE(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Story ID is required.' }, { status: 400 });

  const { error: dbErr } = await db.from('stories').delete().eq('id', id);
  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
