import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import { contentService } from '@/lib/services/contentService';
import { EmptyState } from '@/components/ui/StateDisplay';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Understanding Zoroastrianism | The Last Words',
  description:
    'Explore the core beliefs, theology, scriptures, and symbols of Zoroastrianism across dedicated educational pages.',
};

export default async function ZoroastrianismOverviewPage() {
  const { data: topics } = await contentService.getEducationalTopics(true);

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Educational Archive"
        title="Understanding Zoroastrianism"
        subtitle="Mazdayasna: The Worship of Wisdom"
        description="Zoroastrianism (Mazdayasna) originated in ancient Iran through the teachings of Prophet Zarathustra. Explore each foundational belief and historical topic in its own dedicated guide below."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-14">
        {/* Historiographical Context Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-heritage-beige-dark/60 border border-heritage-gold/45 space-y-2">
          <span className="font-display text-xs uppercase tracking-widest text-heritage-red block">
            Historical Context
          </span>
          <p className="text-sm sm:text-base text-heritage-charcoal/85 leading-relaxed font-sans">
            Scholars recognise Zoroastrianism as one of the earliest ethical religious traditions of the ancient world. Descriptions of it as the world&apos;s oldest monotheistic faith, as well as the exact century of Zarathustra&apos;s life (ranging between the second millennium BCE and the sixth century BCE), remain active areas of historical study.
          </p>
        </div>

        {/* Directory of Independent Topic Pages */}
        {topics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topics.map((topic, index) => (
              <Link
                key={topic.id}
                href={`/zoroastrianism/${topic.slug}`}
                className="group p-8 rounded-2xl bg-heritage-beige border border-heritage-gold/40 hover:border-heritage-orange shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
                      Topic {String(index + 1).padStart(2, '0')}
                    </span>
                    {topic.subtitle && (
                      <span className="font-display text-xs text-heritage-charcoal/70 uppercase tracking-wider">
                        {topic.subtitle}
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif text-3xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                    {topic.title}
                  </h2>

                  <p className="text-sm sm:text-base text-heritage-charcoal/80 leading-relaxed font-sans">
                    {topic.short_description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors">
                  <span>Open Topic Guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Educational Topics Unavailable"
            message="No published topics were found at this moment."
            actionHref="/"
            actionLabel="Return Home"
          />
        )}

        {/* Source Attribution */}
        <div className="p-6 rounded-2xl bg-heritage-charcoal text-heritage-beige flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-heritage-gold/30">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-heritage-gold shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-heritage-beige/85 font-sans">
              <strong className="text-heritage-gold font-display uppercase tracking-wider block">
                Academic and Institutional Sources
              </strong>
              Prepared with reference to Encyclopaedia Britannica, Encyclopaedia Iranica, Avesta.org translations, and UNESCO heritage records.
            </div>
          </div>
          <Link
            href="/journey"
            className="px-5 py-2.5 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider transition-colors shrink-0 text-center"
          >
            Next: The Parsi Journey
          </Link>
        </div>
      </div>
    </div>
  );
}
