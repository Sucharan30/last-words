import React from 'react';
import Link from 'next/link';
import { sampleStories } from '@/lib/data/storiesData';
import { ArrowRight, MessageSquareQuote, MapPin, Sparkles } from 'lucide-react';

export default function CommunityStoriesSection() {
  const featuredStories = sampleStories.slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-parsi-beige/30 text-parsi-indigo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parsi-ivory border border-parsi-gold/40 text-parsi-orange text-xs font-semibold uppercase tracking-widest">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>Oral Histories & Personal Voices</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-indigo">
              Hear From Our Community
            </h2>
            <p className="text-base text-parsi-indigo/70 font-sans">
              Intimate memories, childhood Navjotes, cherished family recipes, and wisdom recorded directly from Parsi elders across the globe.
            </p>
          </div>

          <Link
            href="/stories"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs uppercase tracking-wider font-semibold transition-all shrink-0"
          >
            <span>Explore All Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredStories.map((story) => (
            <article
              key={story.id}
              className="rounded-2xl overflow-hidden bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Visual */}
                <div className="relative h-56 w-full overflow-hidden bg-parsi-beige">
                  <img
                    src={story.featured_image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {story.contributor_location && (
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-parsi-gold text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
                      <MapPin className="w-3 h-3 text-parsi-orange" />
                      <span>{story.contributor_location}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="text-xs text-parsi-orange font-semibold uppercase tracking-wider">
                    Story from {story.contributor_name} {story.contributor_age && `(Age ${story.contributor_age})`}
                  </div>

                  <h3 className="font-serif text-xl font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors leading-snug">
                    <Link href={`/stories/${story.slug}`}>
                      {story.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-parsi-indigo/70 leading-relaxed line-clamp-3 font-sans">
                    {story.short_description}
                  </p>
                </div>
              </div>

              {/* Link CTA */}
              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/stories/${story.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-parsi-indigo group-hover:text-parsi-orange transition-colors"
                >
                  <span>Read Full Oral Memoir</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Contribute Banner */}
        <div className="mt-12 p-8 rounded-2xl bg-parsi-indigo text-parsi-ivory flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl font-bold text-parsi-gold">
              Do you have a family story or elder interview to share?
            </h4>
            <p className="text-xs sm:text-sm text-parsi-ivory/80">
              Contribute your memories to The Last Words archive. Every submission is preserved with reverence.
            </p>
          </div>
          <Link
            href="/share-story"
            className="px-6 py-3 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs uppercase tracking-wider font-semibold transition-all shrink-0"
          >
            Contribute Your Memory
          </Link>
        </div>

      </div>
    </section>
  );
}

