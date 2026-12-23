import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';

const ALLOWED_PUBLIC_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'audio/mpeg',
  'audio/mp4',
  'video/mp4',
  'application/pdf',
]);
const MAX_PUBLIC_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: NextRequest) {
  const { isAdmin, error: authErr } = await verifyAdminSession();
  if (!isAdmin) {
    return NextResponse.json({ error: authErr || 'Unauthorised' }, { status: 401 });
  }

  const serviceClient = createAdminServiceClient();
  if (!serviceClient) {
    return NextResponse.json({ error: 'Storage service unavailable.' }, { status: 503 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const folder = String(formData.get('folder') || 'stories').replace(/[^a-z0-9_-]/gi, '');

    if (!file || file.size === 0) {
      return NextResponse.json({ error: 'No file selected.' }, { status: 400 });
    }
    if (!ALLOWED_PUBLIC_MIMES.has(file.type)) {
      return NextResponse.json({ error: 'Unsupported file format.' }, { status: 400 });
    }
    if (file.size > MAX_PUBLIC_BYTES) {
      return NextResponse.json({ error: 'File exceeds the 10 MB limit.' }, { status: 400 });
    }

    const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
    const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const storagePath = `${folder || 'stories'}/${fileName}`;
    const arrayBuffer = await file.arrayBuffer();

    const { error: uploadError } = await serviceClient.storage
      .from('public-heritage-media')
      .upload(storagePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.error('Admin public media upload error:', uploadError.message);
      return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
    }

    const { data: urlData } = serviceClient.storage
      .from('public-heritage-media')
      .getPublicUrl(storagePath);

    return NextResponse.json({
      fileName: file.name,
      storagePath,
      publicUrl: urlData.publicUrl,
      mimeType: file.type,
    });
  } catch (err) {
    console.error('Admin upload exception:', err);
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }
}
