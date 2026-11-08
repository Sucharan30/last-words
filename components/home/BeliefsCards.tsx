'use client';

import React from 'react';
import Link from 'next/link';
import { beliefsData } from '@/lib/data/beliefsData';
import { Sparkles, MessageCircle, HeartHandshake, Compass, Flame, Leaf, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6 text-parsi-gold" />,
  MessageCircle: <MessageCircle className="w-6 h-6 text-parsi-orange" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-parsi-indigo" />,
  Compass: <Compass className="w-6 h-6 text-parsi-gold" />,
  Flame: <Flame className="w-6 h-6 text-parsi-orange" />,
  Leaf: <Leaf className="w-6 h-6 text-emerald-600" />,
};

export default function BeliefsCards() {
  return (
    <section className="py-20 lg:py-28 bg-parsi-beige/40 text-parsi-indigo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
            Pillars of Faith & Wisdom
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-indigo">
            Explore the Sacred Beliefs
          </h2>
          <p className="text-base sm:text-lg text-parsi-indigo/70 font-sans">
            Zoroastrianism is not built on dogma, but on ethical clarity, free will, environmental guardianship, and the continuous active pursuit of cosmic harmony.
          </p>
        </div>

        {/* Grid of Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {beliefsData.map((belief) => {
            return (
              <Link
                key={belief.id}
                href={`/zoroastrianism#${belief.id}`}
                className="group p-8 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-parsi-beige/60 border border-parsi-gold/30 flex items-center justify-center transition-transform group-hover:scale-110">
                    {iconMap[belief.iconName] || <Sparkles className="w-6 h-6 text-parsi-gold" />}
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-parsi-orange font-sans">
                      {belief.avestanName}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors mt-0.5">
                      {belief.title}
                    </h3>
                  </div>

                  <p className="text-sm text-parsi-indigo/75 leading-relaxed font-sans">
                    {belief.shortDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-parsi-beige flex items-center justify-between text-xs font-semibold text-parsi-orange uppercase tracking-wider group-hover:text-parsi-indigo transition-colors">
                  <span>Explore Theological Context</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <Link
            href="/zoroastrianism"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs uppercase tracking-wider font-semibold transition-all shadow-sm"
          >
            <span>Dive Deep into Sacred Scriptures & Faravahar Symbolism</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}

