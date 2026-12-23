import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import TraditionsFilterGrid from '@/components/traditions/TraditionsFilterGrid';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Customs and Traditions | The Last Words',
  description:
    'Explore Parsi and Zoroastrian rites of passage, festivals, prayer practices, and culinary traditions preserved across generations.',
};

export default async function TraditionsArchivePage() {
  const traditions = await contentService.getTraditions(true);

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Living Cultural Archive"
        title="Customs and Sacred Traditions"
        description="Explore ceremonies, seasonal observances, fire temple practices, and culinary heritage shaped over centuries."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <TraditionsFilterGrid traditions={traditions} />
      </div>
    </div>
  );
}
