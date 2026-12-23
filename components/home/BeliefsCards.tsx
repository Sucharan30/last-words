import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Compass, Flame, Leaf, BookOpen, Sun, HeartHandshake } from 'lucide-react';
import { EducationalTopic } from '@/types';

const slugIconMap: Record<string, React.ReactNode> = {
  'ahura-mazda': <Sun className="w-6 h-6 text-heritage-gold" aria-hidden="true" />,
  zarathustra: <BookOpen className="w-6 h-6 text-heritage-orange" aria-hidden="true" />,
  'good-thoughts-words-deeds': <HeartHandshake className="w-6 h-6 text-heritage-red" aria-hidden="true" />,
  'cosmic-truth': <Compass className="w-6 h-6 text-heritage-gold" aria-hidden="true" />,
  'sacred-fire': <Flame className="w-6 h-6 text-heritage-orange" aria-hidden="true" />,
  'avesta-scriptures': <BookOpen className="w-6 h-6 text-heritage-red" aria-hidden="true" />,
  'sanctity-of-nature': <Leaf className="w-6 h-6 text-heritage-gold" aria-hidden="true" />,
  'faravahar-symbolism': <Sparkles className="w-6 h-6 text-heritage-orange" aria-hidden="true" />,
};

export default function BeliefsCards({ topics }: { topics: EducationalTopic[] }) {
  return (
    <section className="py-20 lg:py-24 bg-heritage-beige-dark/45 text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
            Core Theology and Ethics
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal">
            Zoroastrian Beliefs
          </h2>
          <p className="text-base sm:text-lg text-heritage-charcoal/80 font-sans">
            Select any principle below to explore its dedicated educational guide, Avestan context, and historical sources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/zoroastrianism/${topic.slug}`}
              className="group p-6 rounded-2xl bg-heritage-beige border border-heritage-gold/35 hover:border-heritage-orange shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="w-11 h-11 rounded-xl bg-heritage-charcoal flex items-center justify-center border border-heritage-gold/40">
                  {slugIconMap[topic.slug] || <Sparkles className="w-5 h-5 text-heritage-gold" aria-hidden="true" />}
                </div>

                <div>
                  {topic.subtitle && (
                    <span className="font-display text-xs uppercase tracking-wider text-heritage-red block">
                      {topic.subtitle}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl font-medium text-heritage-charcoal group-hover:text-heritage-red transition-colors mt-1 leading-snug">
                    {topic.title}
                  </h3>
                </div>

                <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans line-clamp-3">
                  {topic.short_description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-heritage-beige-dark flex items-center justify-between font-display text-xs uppercase tracking-wider text-heritage-red group-hover:text-heritage-charcoal transition-colors">
                <span>Read Dedicated Guide</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/zoroastrianism"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>View Complete Zoroastrianism Overview</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
