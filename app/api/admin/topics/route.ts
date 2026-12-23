import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { data, error: dbErr } = await db
    .from('educational_topics')
    .select('*')
    .order('display_order', { ascending: true });

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ topics: data || [] });
}

export async function POST(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  const title = String(body.title || '').trim();
  const slug =
    String(body.slug || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-') ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  if (!title || !body.short_description || !body.content) {
    return NextResponse.json({ error: 'Title, description, and content are required.' }, { status: 400 });
  }

  const { data, error: dbErr } = await db
    .from('educational_topics')
    .insert([
      {
        title,
        slug,
        subtitle: body.subtitle || null,
        short_description: body.short_description,
        content: body.content,
        image_url: body.image_url || null,
        source_references: Array.isArray(body.source_references) ? body.source_references : [],
        display_order: Number(body.display_order) || 0,
        published: body.published !== false,
      },
    ])
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ topic: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Topic ID is required.' }, { status: 400 });

  const updates: Record<string, unknown> = {};
  for (const key of ['title', 'slug', 'subtitle', 'short_description', 'content', 'image_url', 'source_references', 'display_order', 'published']) {
    if (key in body) updates[key] = body[key];
  }

  const { data, error: dbErr } = await db
    .from('educational_topics')
    .update(updates)
    .eq('id', body.id)
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ topic: data });
}

export async function DELETE(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Topic ID is required.' }, { status: 400 });

  const { error: dbErr } = await db.from('educational_topics').delete().eq('id', id);
  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
