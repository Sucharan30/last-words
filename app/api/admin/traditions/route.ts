import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { data, error: dbErr } = await db
    .from('traditions')
    .select('*')
    .order('display_order', { ascending: true });

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ traditions: data || [] });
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

  if (!title || !body.description || !body.content) {
    return NextResponse.json({ error: 'Title, description, and content are required.' }, { status: 400 });
  }

  const { data, error: dbErr } = await db
    .from('traditions')
    .insert([
      {
        title,
        slug,
        subtitle: body.subtitle || null,
        description: body.description,
        content: body.content,
        historical_significance: body.historical_significance || null,
        key_elements: Array.isArray(body.key_elements) ? body.key_elements : [],
        related_traditions: Array.isArray(body.related_traditions) ? body.related_traditions : [],
        image_url: body.image_url || null,
        category: body.category || 'ceremonies',
        display_order: Number(body.display_order) || 0,
        published: body.published !== false,
      },
    ])
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ tradition: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Tradition ID is required.' }, { status: 400 });

  const updates: Record<string, unknown> = {};
  for (const key of [
    'title',
    'slug',
    'subtitle',
    'description',
    'content',
    'historical_significance',
    'key_elements',
    'related_traditions',
    'image_url',
    'category',
    'display_order',
    'published',
  ]) {
    if (key in body) updates[key] = body[key];
  }

  const { data, error: dbErr } = await db
    .from('traditions')
    .update(updates)
    .eq('id', body.id)
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ tradition: data });
}

export async function DELETE(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Tradition ID is required.' }, { status: 400 });

  const { error: dbErr } = await db.from('traditions').delete().eq('id', id);
  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
