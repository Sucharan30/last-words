import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';
import { EmptyState } from '@/components/ui/StateDisplay';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

interface TraditionDetailPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: TraditionDetailPageProps): Promise<Metadata> {
  const tradition = await contentService.getTraditionBySlug(params.slug, true);
  if (!tradition) return { title: 'Tradition Not Found | The Last Words' };
  return {
    title: `${tradition.title} | Traditions | The Last Words`,
    description: tradition.description,
  };
}

export default async function TraditionDetailPage({ params }: TraditionDetailPageProps) {
  const [tradition, allTraditions, storiesResult] = await Promise.all([
    contentService.getTraditionBySlug(params.slug, true),
    contentService.getTraditions(true),
    contentService.getStories({ traditionSlug: params.slug }, true),
  ]);

  if (!tradition) {
    notFound();
  }

  const relatedStories = storiesResult.data;
  const relatedTraditionObjects = allTraditions.filter((t) =>
    (tradition.related_traditions || []).includes(t.slug)
  );

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline={`Category: ${tradition.category}`}
        title={tradition.title}
        subtitle={tradition.subtitle || undefined}
        description={tradition.description}
        backHref="/traditions"
        backLabel="Back to All Traditions"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-16">
        {/* Image or Archival Placeholder */}
        <div className="rounded-3xl overflow-hidden shadow-warm-lg border-2 border-heritage-gold/40 bg-heritage-charcoal">
          {tradition.image_url ? (
            <img
              src={tradition.image_url}
              alt={tradition.title}
              className="w-full h-80 sm:h-[420px] object-cover"
            />
          ) : (
            <CulturalPlaceholderVisual
              title={tradition.title}
              subtitle="Authentic ceremony photograph awaiting addition by Site Admin: Theia Ginwalla"
              label="Tradition Photograph Slot"
              className="h-72 sm:h-80"
              variant="archival"
            />
          )}
        </div>

        {/* Main Content + Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif text-3xl font-medium text-heritage-charcoal">
              Cultural and Ceremonial Practice
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-heritage-charcoal/85 leading-relaxed font-sans whitespace-pre-line">
              {tradition.content}
            </div>

            {tradition.historical_significance && (
              <div className="mt-6 p-6 rounded-2xl bg-heritage-beige-dark/60 border-l-4 border-heritage-red space-y-2">
                <span className="font-display text-xs uppercase tracking-widest text-heritage-red block">
                  Historical Significance
                </span>
                <p className="text-sm sm:text-base text-heritage-charcoal/85 font-serif italic leading-relaxed">
                  {tradition.historical_significance}
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            {tradition.key_elements && tradition.key_elements.length > 0 && (
              <div className="p-6 rounded-2xl bg-heritage-charcoal text-heritage-beige border border-heritage-gold/40 shadow-warm space-y-4">
                <h3 className="font-serif text-xl font-medium text-heritage-gold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
                  <span>Key Elements</span>
                </h3>
                <ul className="space-y-3">
                  {tradition.key_elements.map((elem, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-heritage-beige/85 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-heritage-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{elem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/45 space-y-3">
              <h4 className="font-display text-base uppercase tracking-wider text-heritage-charcoal">
                Share a Family Memory
              </h4>
              <p className="text-xs text-heritage-charcoal/80 leading-relaxed font-sans">
                Do you or your family elders have personal stories or photographs linked to {tradition.title}?
              </p>
              <Link
                href="/share-story"
                className="block w-full text-center py-2.5 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors"
              >
                Share Your Story
              </Link>
            </div>
          </aside>
        </section>

        {/* Related Traditions */}
        {relatedTraditionObjects.length > 0 && (
          <section className="pt-8 border-t border-heritage-beige-dark space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
              Related Traditions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedTraditionObjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/traditions/${rel.slug}`}
                  className="p-5 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 hover:border-heritage-orange transition-colors flex items-center justify-between gap-4 group"
                >
                  <div>
                    <span className="font-display text-xs uppercase tracking-wider text-heritage-red">
                      {rel.category}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-heritage-charcoal group-hover:text-heritage-red">
                      {rel.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-heritage-red shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Community Stories */}
        <section className="pt-8 border-t border-heritage-beige-dark space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
                Oral Archive
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
                Community Stories Connected to {tradition.title}
              </h2>
            </div>
            <Link
              href="/stories"
              className="hidden sm:inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
            >
              <span>All Stories</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {relatedStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedStories.map((story) => (
                <Link
                  key={story.id}
                  href={`/stories/${story.slug}`}
                  className="group p-6 rounded-2xl bg-heritage-beige border border-heritage-gold/40 hover:border-heritage-orange shadow-sm hover:shadow-warm transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="font-display text-xs uppercase tracking-wider text-heritage-red">
                      Shared by {story.contributor_name}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-sm text-heritage-charcoal/80 line-clamp-3 font-sans">
                      {story.short_description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red">
                    <span>Read Story</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title={`Share a Memory About ${tradition.title}`}
              message="No published community stories are linked to this tradition yet. Approved oral memories submitted by community members will appear here."
              actionHref="/share-story"
              actionLabel="Share Your Story"
            />
          )}
        </section>
      </div>
    </div>
  );
}
