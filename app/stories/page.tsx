'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { sampleStories } from '@/lib/data/storiesData';
import { Search, Sparkles, MessageSquareQuote, MapPin, Volume2, Video, ArrowRight, HeartHandshake } from 'lucide-react';

export default function StoriesArchivePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { label: 'All Stories', value: 'all' },
    { label: 'Oral Histories', value: 'c1000000-0000-0000-0000-000000000001' },
    { label: 'Ceremonies & Rites', value: 'c1000000-0000-0000-0000-000000000002' },
    { label: 'Culinary Memories', value: 'c1000000-0000-0000-0000-000000000003' },
    { label: 'Sacred Places', value: 'c1000000-0000-0000-0000-000000000004' },
  ];

  const filteredStories = sampleStories.filter((story) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      story.category_id === selectedCategory ||
      story.category?.id === selectedCategory;

    const matchesSearch =
      searchQuery.trim() === '' ||
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.short_description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.contributor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.content.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <MessageSquareQuote className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Oral History Archive</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-parsi-ivory leading-tight">
            Community Stories & Memories
          </h1>

          <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-2xl mx-auto leading-relaxed font-sans">
            Personal voices, childhood recollections, migration narratives, and elder interviews preserved in authentic personal words.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto pt-4 relative">
            <input
              type="text"
              placeholder="Search by contributor, title, colony..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-parsi-indigo/80 text-parsi-ivory placeholder-parsi-ivory/50 border border-parsi-gold/30 focus:outline-none focus:border-parsi-gold text-sm shadow-inner"
            />
            <Search className="w-4 h-4 text-parsi-gold absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </section>

      {/* Main Archive Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-parsi-beige pb-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat.value
                  ? 'bg-parsi-indigo text-parsi-gold shadow-sm'
                  : 'bg-parsi-beige/50 text-parsi-indigo/70 hover:bg-parsi-beige hover:text-parsi-indigo'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Counter & Submit CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-parsi-indigo/60 uppercase tracking-wider font-semibold">
            Showing {filteredStories.length} Documented Oral Stories
          </div>
          <Link
            href="/share-story"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-parsi-orange hover:text-parsi-orange-hover"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Contribute an Elder Interview</span>
          </Link>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="group rounded-2xl overflow-hidden bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden bg-parsi-beige">
                  <img
                    src={story.featured_image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Media badges (Audio / Video indicator) */}
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    {story.audio_url && (
                      <span className="p-1.5 rounded-full bg-black/70 text-parsi-gold backdrop-blur-sm border border-parsi-gold/30" title="Includes Audio Recording">
                        <Volume2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                    {story.video_url && (
                      <span className="p-1.5 rounded-full bg-black/70 text-parsi-orange backdrop-blur-sm border border-parsi-orange/40" title="Includes Video Snippet">
                        <Video className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  {story.contributor_location && (
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-parsi-gold text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1 font-medium">
                      <MapPin className="w-3 h-3 text-parsi-orange" />
                      <span>{story.contributor_location}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-xs text-parsi-orange font-semibold uppercase tracking-wider block font-sans">
                    {story.contributor_name} {story.contributor_age && `• Age ${story.contributor_age}`}
                  </span>

                  <h3 className="font-serif text-xl font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors leading-snug">
                    <Link href={`/stories/${story.slug}`}>
                      {story.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-parsi-indigo/75 leading-relaxed line-clamp-3 font-sans">
                    {story.short_description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-parsi-beige flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-parsi-indigo group-hover:text-parsi-orange transition-colors">
                <span>Read Full Memory</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="font-serif text-xl text-parsi-indigo font-bold">No community stories found</p>
            <p className="text-sm text-parsi-indigo/60">Try adjusting your search criteria or category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-full bg-parsi-indigo text-parsi-gold text-xs font-semibold uppercase tracking-wider"
            >
              Reset Search
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

