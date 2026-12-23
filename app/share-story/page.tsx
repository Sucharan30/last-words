import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import StorySubmissionForm from '@/components/forms/StorySubmissionForm';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Share Your Story | The Last Words',
  description:
    'Share a personal memory, elder interview, or family photograph with The Last Words cultural preservation archive.',
};

export default async function ShareStoryPage() {
  const traditions = await contentService.getTraditions(true);

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Community Storytelling"
        title="Share Your Story"
        description="Preserve a family memory, elder recollection, or cherished photograph in our cultural archive. Every submission is reviewed privately before publication."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <StorySubmissionForm traditions={traditions} />
      </div>
    </div>
  );
}
