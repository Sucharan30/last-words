import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient } from '@/lib/supabase/server';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const title = String(formData.get('title') || '').trim();
    const storyContent = String(formData.get('story_content') || '').trim();
    const contributorName = String(formData.get('contributor_name') || '').trim() || 'Anonymous';
    const email = String(formData.get('email') || '').trim() || null;
    const category = String(formData.get('category') || '').trim() || 'oral-histories';
    const relatedTraditionSlug = String(formData.get('related_tradition_slug') || '').trim() || null;
    const consentGiven = formData.get('consent_given') === 'true';
    const displayNameConsent = formData.get('display_name_consent') === 'true';
    const file = formData.get('attachment') as File | null;

    if (!title || title.length < 3) {
      return NextResponse.json(
        { success: false, error: 'Please provide a descriptive story title.' },
        { status: 400 }
      );
    }

    if (!storyContent || storyContent.length < 20) {
      return NextResponse.json(
        { success: false, error: 'Please write your story or family memory before submitting.' },
        { status: 400 }
      );
    }

    if (!consentGiven) {
      return NextResponse.json(
        { success: false, error: 'Informed consent is required before submitting.' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address or leave it blank.' },
        { status: 400 }
      );
    }

    const serviceClient = createAdminServiceClient();
    if (!serviceClient) {
      return NextResponse.json(
        {
          success: false,
          error: 'The submission archive service is currently unavailable. Please try again later.',
        },
        { status: 503 }
      );
    }

    const attachmentPaths: string[] = [];

    if (file && file.size > 0) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { success: false, error: 'Only JPEG, PNG, WebP images or PDF documents are accepted.' },
          { status: 400 }
        );
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { success: false, error: 'Attached file exceeds the 5 MB size limit.' },
          { status: 400 }
        );
      }

      const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
      const safeName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
      const storagePath = `submissions/${safeName}`;
      const arrayBuffer = await file.arrayBuffer();

      const { error: uploadError } = await serviceClient.storage
        .from('private-submissions')
        .upload(storagePath, arrayBuffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        console.error('Private submission upload error:', uploadError.message);
        return NextResponse.json(
          { success: false, error: 'Unable to upload the attached file. Please try again.' },
          { status: 500 }
        );
      }

      attachmentPaths.push(storagePath);
    }

    const { data, error: insertError } = await serviceClient
      .from('story_submissions')
      .insert([
        {
          title,
          story_content: storyContent,
          contributor_name: displayNameConsent ? contributorName : 'Anonymous',
          display_name_consent: displayNameConsent,
          email,
          category,
          related_tradition_slug: relatedTraditionSlug,
          attachment_paths: attachmentPaths,
          consent_given: true,
          status: 'pending',
        },
      ])
      .select('id, created_at')
      .single();

    if (insertError || !data) {
      console.error('Submission database insert error:', insertError?.message);
      return NextResponse.json(
        { success: false, error: 'Unable to record your submission right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        referenceId: data.id,
        status: 'pending',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Submission API error:', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while processing your submission.' },
      { status: 500 }
    );
  }
}
