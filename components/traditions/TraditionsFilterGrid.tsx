'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { Tradition } from '@/types';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';

export default function TraditionsFilterGrid({ traditions }: { traditions: Tradition[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { label: 'All Traditions', value: 'all' },
    { label: 'Ceremonies', value: 'ceremonies' },
    { label: 'Festivals', value: 'festivals' },
    { label: 'Prayers and Fire', value: 'prayers' },
    { label: 'Food and Culinary', value: 'food' },
  ];

  const filtered = traditions.filter((tradition) => {
    const matchesCategory = selectedCategory === 'all' || tradition.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      tradition.title.toLowerCase().includes(q) ||
      tradition.description.toLowerCase().includes(q) ||
      (tradition.subtitle || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search and Category Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-heritage-beige-dark pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full font-display text-xs uppercase tracking-wider transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-heritage-charcoal text-heritage-gold shadow-sm'
                  : 'bg-heritage-beige-dark/60 text-heritage-charcoal hover:bg-heritage-beige-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="traditions-search" className="sr-only">
            Search traditions
          </label>
          <input
            id="traditions-search"
            type="text"
            placeholder="Search ceremonies, prayers, foods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-heritage-beige border border-heritage-gold/50 text-sm text-heritage-charcoal placeholder-heritage-charcoal/55 focus:border-heritage-orange focus:outline-none"
          />
          <Search className="w-4 h-4 text-heritage-red absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        </div>
      </div>

      <div className="font-display text-xs text-heritage-charcoal/70 uppercase tracking-wider">
        Showing {filtered.length} Cultural Traditions
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((tradition) => (
            <Link
              key={tradition.id}
              href={`/traditions/${tradition.slug}`}
              className="group rounded-2xl overflow-hidden bg-heritage-beige border border-heritage-gold/40 hover:border-heritage-orange shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden bg-heritage-charcoal">
                  {tradition.image_url ? (
                    <img
                      src={tradition.image_url}
                      alt={tradition.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <CulturalPlaceholderVisual
                      title={tradition.title}
                      label="Tradition Photograph Slot"
                      className="h-60"
                      variant="archival"
                    />
                  )}
                  <span className="absolute top-3 left-3 bg-heritage-charcoal/90 text-heritage-gold font-display text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-heritage-gold/40">
                    {tradition.category}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  {tradition.subtitle && (
                    <p className="font-display text-xs uppercase tracking-wider text-heritage-red">
                      {tradition.subtitle}
                    </p>
                  )}
                  <h2 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                    {tradition.title}
                  </h2>
                  <p className="text-sm text-heritage-charcoal/80 leading-relaxed line-clamp-3 font-sans">
                    {tradition.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors">
                <span>Explore Full Guide</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-14 space-y-3 bg-heritage-beige-dark/40 rounded-2xl border border-heritage-gold/30">
          <p className="font-serif text-2xl text-heritage-charcoal">No matching traditions found</p>
          <p className="text-sm text-heritage-charcoal/75">
            Clear your search or choose a different category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-5 py-2 rounded-full bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
