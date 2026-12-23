import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

interface TopicPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = await contentService.getEducationalTopicBySlug(params.slug, true);
  if (!topic) {
    return {
      title: 'Topic Not Found | The Last Words',
    };
  }
  return {
    title: `${topic.title} | Zoroastrianism | The Last Words`,
    description: topic.short_description,
  };
}

export default async function ZoroastrianismTopicPage({ params }: TopicPageProps) {
  const topic = await contentService.getEducationalTopicBySlug(params.slug, true);

  if (!topic) {
    notFound();
  }

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Zoroastrian Belief and Heritage"
        title={topic.title}
        subtitle={topic.subtitle}
        description={topic.short_description}
        backHref="/zoroastrianism"
        backLabel="Back to Zoroastrianism Overview"
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Visual Asset or Editorial Placeholder */}
        <div className="rounded-2xl overflow-hidden border-2 border-heritage-gold/40 shadow-warm bg-heritage-charcoal">
          {topic.image_url ? (
            <img
              src={topic.image_url}
              alt={topic.title}
              className="w-full h-80 sm:h-96 object-cover"
            />
          ) : (
            <CulturalPlaceholderVisual
              title={topic.title}
              subtitle={topic.subtitle}
              label="Educational Visual Placeholder"
              className="h-64 sm:h-80"
              variant="sacred"
            />
          )}
        </div>

        {/* Dedicated Topic Body */}
        <div className="space-y-6 text-base sm:text-lg text-heritage-charcoal/90 leading-relaxed font-sans">
          {topic.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Source References */}
        {topic.source_references && topic.source_references.length > 0 && (
          <aside className="p-6 rounded-2xl bg-heritage-beige-dark/60 border border-heritage-gold/45 space-y-3">
            <h2 className="font-display text-sm uppercase tracking-widest text-heritage-red flex items-center gap-2">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Reference Sources</span>
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-heritage-charcoal/85 font-sans">
              {topic.source_references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </aside>
        )}

        {/* Clear Back Link */}
        <div className="pt-8 border-t border-heritage-beige-dark flex items-center justify-between">
          <Link
            href="/zoroastrianism"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Beliefs and Topics</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
