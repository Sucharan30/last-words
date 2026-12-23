'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tradition } from '@/types';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';

export default function TraditionsCarousel({ traditions }: { traditions: Tradition[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const trackRef = useRef<HTMLDivElement>(null);

  const categories = [
    { label: 'All Practices', value: 'all' },
    { label: 'Ceremonies', value: 'ceremonies' },
    { label: 'Festivals', value: 'festivals' },
    { label: 'Prayers', value: 'prayers' },
    { label: 'Food and Culinary', value: 'food' },
  ];

  const filteredTraditions =
    activeCategory === 'all'
      ? traditions
      : traditions.filter((t) => t.category === activeCategory);

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -360 : 360;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-24 bg-heritage-beige text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
              Living Cultural Tapestry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal">
              Parsi Customs and Traditions
            </h2>
            <p className="text-base text-heritage-charcoal/80 font-sans">
              From the Navjote initiation and spring Navroz tables to Parsi weddings and fire temple observances, explore living community practices.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll traditions left"
                className="p-2.5 rounded-full bg-heritage-beige-dark hover:bg-heritage-gold/40 text-heritage-charcoal transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll traditions right"
                className="p-2.5 rounded-full bg-heritage-beige-dark hover:bg-heritage-gold/40 text-heritage-charcoal transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/traditions"
              className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
            >
              <span>View All Traditions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full font-display text-xs uppercase tracking-wider transition-colors ${
                activeCategory === cat.value
                  ? 'bg-heritage-charcoal text-heritage-gold shadow-sm'
                  : 'bg-heritage-beige-dark/65 text-heritage-charcoal hover:bg-heritage-beige-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {filteredTraditions.map((tradition) => (
            <Link
              key={tradition.id}
              href={`/traditions/${tradition.slug}`}
              className="snap-start shrink-0 w-[300px] sm:w-[360px] group rounded-2xl overflow-hidden bg-heritage-beige border border-heritage-gold/40 hover:border-heritage-orange shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden bg-heritage-charcoal">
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
                      className="h-52"
                      variant="archival"
                    />
                  )}
                  <span className="absolute top-3 left-3 bg-heritage-charcoal/90 text-heritage-gold font-display text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-heritage-gold/40">
                    {tradition.category}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <h3 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                    {tradition.title}
                  </h3>
                  <p className="text-sm text-heritage-charcoal/80 leading-relaxed line-clamp-3 font-sans">
                    {tradition.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors">
                <span>Explore Ritual and Meaning</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
