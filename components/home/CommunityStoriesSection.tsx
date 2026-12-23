import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageSquareQuote, MapPin } from 'lucide-react';
import { Story } from '@/types';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';
import { EmptyState } from '@/components/ui/StateDisplay';

export default function CommunityStoriesSection({ stories }: { stories: Story[] }) {
  const featuredStories = stories.slice(0, 3);

  return (
    <section className="py-20 lg:py-24 bg-heritage-beige-dark/45 text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-beige border border-heritage-gold/45 text-heritage-red font-display text-xs uppercase tracking-widest">
              <MessageSquareQuote className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Oral Histories and Personal Voices</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal">
              Stories and Experiences from Community Members
            </h2>
            <p className="text-base text-heritage-charcoal/80 font-sans">
              Authentic family recollections, elder interviews, and cultural memories contributed with informed consent and curated for future generations.
            </p>
          </div>

          <Link
            href="/stories"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider transition-colors shrink-0"
          >
            <span>Explore All Stories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {featuredStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="rounded-2xl overflow-hidden bg-heritage-beige border border-heritage-gold/40 shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-heritage-charcoal">
                    {story.featured_image ? (
                      <img
                        src={story.featured_image}
                        alt={story.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <CulturalPlaceholderVisual
                        title={story.title}
                        label="Community Story Archive"
                        className="h-56"
                        variant="archival"
                      />
                    )}
                    {story.contributor_location && (
                      <div className="absolute bottom-3 left-3 bg-heritage-charcoal/90 text-heritage-gold text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-medium border border-heritage-gold/30">
                        <MapPin className="w-3 h-3 text-heritage-orange" aria-hidden="true" />
                        <span>{story.contributor_location}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="font-display text-xs text-heritage-red uppercase tracking-wider">
                      Shared by {story.contributor_name}
                      {story.contributor_age ? ` (Age ${story.contributor_age})` : ''}
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors leading-snug">
                      <Link href={`/stories/${story.slug}`}>{story.title}</Link>
                    </h3>

                    <p className="text-sm text-heritage-charcoal/80 leading-relaxed line-clamp-3 font-sans">
                      {story.short_description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href={`/stories/${story.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="The Oral Archive Awaits Community Voices"
            message="No personal community stories have been published yet. To maintain authenticity, only genuine consented memories reviewed by Site Admin: Theia Ginwalla appear here."
            actionHref="/share-story"
            actionLabel="Share Your Story"
          />
        )}
      </div>
    </section>
  );
}
