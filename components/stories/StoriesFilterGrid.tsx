'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Volume2, Video, ArrowRight } from 'lucide-react';
import { Story, Category } from '@/types';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';
import { EmptyState } from '@/components/ui/StateDisplay';

export default function StoriesFilterGrid({
  stories,
  categories,
}: {
  stories: Story[];
  categories: Category[];
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = stories.filter((story) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      story.category?.slug === selectedCategory ||
      story.category_id === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      story.title.toLowerCase().includes(q) ||
      story.short_description.toLowerCase().includes(q) ||
      story.contributor_name.toLowerCase().includes(q) ||
      story.content.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  if (stories.length === 0) {
    return (
      <EmptyState
        title="The Community Story Archive Awaits Its First Contributions"
        message="To uphold historical and personal integrity, only genuine stories submitted with informed consent and approved by Site Admin: Theia Ginwalla are published here."
        actionHref="/share-story"
        actionLabel="Share Your Story"
      />
    );
  }

  return (
    <div className="space-y-10">
      {/* Search and Category Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-heritage-beige-dark pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-display text-xs uppercase tracking-wider transition-colors ${
              selectedCategory === 'all'
                ? 'bg-heritage-charcoal text-heritage-gold shadow-sm'
                : 'bg-heritage-beige-dark/60 text-heritage-charcoal hover:bg-heritage-beige-dark'
            }`}
          >
            All Stories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full font-display text-xs uppercase tracking-wider transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-heritage-charcoal text-heritage-gold shadow-sm'
                  : 'bg-heritage-beige-dark/60 text-heritage-charcoal hover:bg-heritage-beige-dark'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="stories-search" className="sr-only">
            Search community stories
          </label>
          <input
            id="stories-search"
            type="text"
            placeholder="Search by title, contributor, place..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-heritage-beige border border-heritage-gold/50 text-sm text-heritage-charcoal placeholder-heritage-charcoal/55 focus:border-heritage-orange focus:outline-none"
          />
          <Search className="w-4 h-4 text-heritage-red absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="font-display text-xs text-heritage-charcoal/70 uppercase tracking-wider">
          Showing {filtered.length} Published Community Stories
        </div>
        <Link
          href="/share-story"
          className="font-display text-xs uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
        >
          Share Your Story &rarr;
        </Link>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((story) => (
            <article
              key={story.id}
              className="group rounded-2xl overflow-hidden bg-heritage-beige border border-heritage-gold/40 hover:border-heritage-orange shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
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
                      label="Oral History Archive"
                      className="h-56"
                      variant="archival"
                    />
                  )}

                  <div className="absolute top-3 right-3 flex gap-1.5">
                    {story.audio_url && (
                      <span
                        className="p-1.5 rounded-full bg-heritage-charcoal/90 text-heritage-gold border border-heritage-gold/40"
                        title="Includes Audio Recording"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                    {story.video_url && (
                      <span
                        className="p-1.5 rounded-full bg-heritage-charcoal/90 text-heritage-orange border border-heritage-orange/40"
                        title="Includes Video"
                      >
                        <Video className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  {story.contributor_location && (
                    <div className="absolute bottom-3 left-3 bg-heritage-charcoal/90 text-heritage-gold text-xs px-2.5 py-1 rounded-full flex items-center gap-1 border border-heritage-gold/30">
                      <MapPin className="w-3 h-3 text-heritage-orange" aria-hidden="true" />
                      <span>{story.contributor_location}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-2.5">
                  <span className="font-display text-xs text-heritage-red uppercase tracking-wider block">
                    {story.contributor_name}
                    {story.contributor_age ? ` | Age ${story.contributor_age}` : ''}
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors leading-snug">
                    <Link href={`/stories/${story.slug}`}>{story.title}</Link>
                  </h2>
                  <p className="text-sm text-heritage-charcoal/80 leading-relaxed line-clamp-3 font-sans">
                    {story.short_description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors">
                <span>Read Full Story</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-14 space-y-3 bg-heritage-beige-dark/40 rounded-2xl border border-heritage-gold/30">
          <p className="font-serif text-2xl text-heritage-charcoal">No matching stories found</p>
          <p className="text-sm text-heritage-charcoal/75">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-5 py-2 rounded-full bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase tracking-wider"
          >
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
}
