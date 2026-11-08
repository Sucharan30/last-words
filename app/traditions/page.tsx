'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { Sparkles, Search, ArrowRight, Flame } from 'lucide-react';

export default function TraditionsArchivePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { label: 'All Traditions', value: 'all' },
    { label: 'Ceremonies', value: 'ceremonies' },
    { label: 'Festivals', value: 'festivals' },
    { label: 'Prayers & Fire', value: 'prayers' },
    { label: 'Food & Culinary', value: 'food' },
  ];

  const filteredTraditions = sampleTraditions.filter((tradition) => {
    const matchesCategory =
      selectedCategory === 'all' || tradition.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      tradition.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tradition.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tradition.subtitle?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Cultural Encyclopedia</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-parsi-ivory leading-tight">
            Customs & Sacred Traditions
          </h1>

          <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-2xl mx-auto leading-relaxed font-sans">
            An archive of living rituals, rites of passage, liturgical celebrations, and culinary heritage preserved through generations.
          </p>

          {/* Search bar inside header */}
          <div className="max-w-md mx-auto pt-4 relative">
            <input
              type="text"
              placeholder="Search ceremonies, prayers, foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-parsi-indigo/80 text-parsi-ivory placeholder-parsi-ivory/50 border border-parsi-gold/30 focus:outline-none focus:border-parsi-gold text-sm shadow-inner"
            />
            <Search className="w-4 h-4 text-parsi-gold absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </section>

      {/* Main Archive Grid */}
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

        {/* Results Counter */}
        <div className="text-xs text-parsi-indigo/60 uppercase tracking-wider font-semibold">
          Showing {filteredTraditions.length} Cultural Traditions
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTraditions.map((tradition) => (
            <Link
              key={tradition.id}
              href={`/traditions/${tradition.slug}`}
              className="group rounded-2xl overflow-hidden bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 w-full overflow-hidden bg-parsi-beige">
                  <img
                    src={tradition.image_url}
                    alt={tradition.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-parsi-indigo/90 text-parsi-gold text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-parsi-gold/30">
                    {tradition.category}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-parsi-gold-light transition-colors">
                      {tradition.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  {tradition.subtitle && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-parsi-orange font-sans">
                      {tradition.subtitle}
                    </p>
                  )}
                  <p className="text-sm text-parsi-indigo/75 leading-relaxed line-clamp-3 font-sans">
                    {tradition.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-parsi-beige flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-parsi-orange group-hover:text-parsi-indigo transition-colors">
                <span>Explore Full Guide & Stories</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {filteredTraditions.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="font-serif text-xl text-parsi-indigo font-bold">No traditions found</p>
            <p className="text-sm text-parsi-indigo/60">Try clearing your search query or selecting a different category.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-full bg-parsi-indigo text-parsi-gold text-xs font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

