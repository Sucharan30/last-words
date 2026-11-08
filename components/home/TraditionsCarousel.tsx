'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function TraditionsCarousel() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { label: 'All Practices', value: 'all' },
    { label: 'Ceremonies', value: 'ceremonies' },
    { label: 'Festivals', value: 'festivals' },
    { label: 'Prayers', value: 'prayers' },
    { label: 'Food & Culinary', value: 'food' },
  ];

  const filteredTraditions = activeCategory === 'all'
    ? sampleTraditions
    : sampleTraditions.filter((t) => t.category === activeCategory);

  return (
    <section className="py-20 lg:py-28 bg-parsi-ivory text-parsi-indigo border-b border-parsi-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              Living Cultural Tapestry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-indigo">
              Customs & Traditions
            </h2>
            <p className="text-base text-parsi-indigo/70 font-sans">
              From the sacred investiture of the Navjote to the joyous spring tables of Navroz, explore the sacred rituals that define Parsi life.
            </p>
          </div>

          <Link
            href="/traditions"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-parsi-orange hover:text-parsi-orange-hover shrink-0"
          >
            <span>View All Traditions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all ${
                activeCategory === cat.value
                  ? 'bg-parsi-indigo text-parsi-gold shadow-sm'
                  : 'bg-parsi-beige/50 text-parsi-indigo/70 hover:bg-parsi-beige hover:text-parsi-indigo'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTraditions.map((tradition) => (
            <Link
              key={tradition.id}
              href={`/traditions/${tradition.slug}`}
              className="group rounded-2xl overflow-hidden bg-parsi-ivory-light border border-parsi-beige-dark/40 shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden bg-parsi-beige">
                <img
                  src={tradition.image_url}
                  alt={tradition.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-parsi-indigo/90 text-parsi-gold text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-parsi-gold/30">
                  {tradition.category}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-parsi-gold-light transition-colors">
                    {tradition.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm text-parsi-indigo/75 leading-relaxed line-clamp-3 font-sans">
                  {tradition.description}
                </p>

                <div className="pt-4 border-t border-parsi-beige flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-parsi-orange group-hover:text-parsi-indigo transition-colors">
                  <span>Explore Ritual & Meaning</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

