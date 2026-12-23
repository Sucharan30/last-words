import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import StoriesFilterGrid from '@/components/stories/StoriesFilterGrid';
import { ErrorState } from '@/components/ui/StateDisplay';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Community Stories | The Last Words',
  description:
    'Read genuine personal memories, family histories, and elder oral histories preserved in The Last Words archive.',
};

export default async function StoriesArchivePage() {
  const [storiesResult, categories] = await Promise.all([
    contentService.getStories({}, true),
    contentService.getCategories(true),
  ]);

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Oral History Archive"
        title="Community Stories and Memories"
        description="Authentic personal voices, childhood recollections, and family memories approved for preservation."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        {storiesResult.error ? (
          <ErrorState message={storiesResult.error} />
        ) : (
          <StoriesFilterGrid stories={storiesResult.data} categories={categories} />
        )}
      </div>
    </div>
  );
}
