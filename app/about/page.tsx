import React from 'react';
import Link from 'next/link';
import { ShieldCheck, BookOpen, Compass, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';

export const metadata = {
  title: 'About the Project | The Last Words',
  description:
    'Learn about the purpose of The Last Words: Generations Exchange, created by Theia Ginwalla to preserve Zoroastrian and Parsi cultural heritage.',
};

export default function AboutPage() {
  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Cultural Preservation Initiative"
        title="About The Last Words"
        subtitle="Generations Exchange | Created by Theia Ginwalla"
        description="A digital oral-history and cultural heritage archive connecting younger generations with Parsi and Zoroastrian wisdom."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
        {/* Purpose */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
              Project Purpose
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-charcoal">
              Why This Archive Exists
            </h2>
            <div className="space-y-4 text-base text-heritage-charcoal/85 leading-relaxed font-sans">
              <p>
                <strong>The Last Words: Generations Exchange</strong> was created by <strong>Theia Ginwalla</strong> to preserve Zoroastrian beliefs, historical journeys, living customs, and personal family memories across generations.
              </p>
              <p>
                The archive serves both younger community members seeking deeper understanding of their heritage and visitors or researchers wishing to explore Zoroastrian philosophy and Parsi history through reliable sources and authentic community voices.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold/40 shadow-warm">
              <CulturalPlaceholderVisual
                title="Portrait of Theia Ginwalla"
                subtitle="Creator photograph placeholder"
                label="Creator Portrait Slot"
                className="h-56"
                variant="portrait"
              />
              <div className="p-6 bg-heritage-overlay space-y-1 border-t border-heritage-gold/25">
                <h3 className="font-serif text-2xl font-medium text-heritage-gold">
                  Theia Ginwalla
                </h3>
                <p className="font-display text-xs uppercase tracking-wider text-heritage-orange">
                  Creator &amp; Site Admin: Theia Ginwalla
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Editable Personal Statement */}
        <section className="p-8 sm:p-10 rounded-3xl bg-heritage-beige-dark/60 border border-heritage-gold/50 space-y-4">
          <span className="font-display text-xs uppercase tracking-widest text-heritage-red block">
            Creator&apos;s Note (Editorial Placeholder)
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
            Personal Motivation and Connection
          </h2>
          <p className="text-base text-heritage-charcoal/85 leading-relaxed font-serif italic">
            &ldquo;Editorial placeholder: This section is reserved for Theia Ginwalla&apos;s personal statement explaining her inspiration, family stories, and vision for bridging generations through oral history.&rdquo;
          </p>
        </section>

        {/* Ethical Principles */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
              Archival Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-charcoal">
              Ethical Preservation and Consent
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 space-y-2">
              <ShieldCheck className="w-6 h-6 text-heritage-red" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-heritage-charcoal">Informed Consent</h3>
              <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans">
                No personal memory or photograph is published without explicit consent, and contributors choose whether their name is shown.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 space-y-2">
              <Compass className="w-6 h-6 text-heritage-orange" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-heritage-charcoal">Curator Review</h3>
              <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans">
                Every visitor submission enters a private moderation queue reviewed by Site Admin: Theia Ginwalla before publication.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 space-y-2">
              <BookOpen className="w-6 h-6 text-heritage-gold" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-heritage-charcoal">Historical Care</h3>
              <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans">
                Educational pages clearly distinguish traditional narratives from verified archaeological and historical evidence.
              </p>
            </div>
          </div>
        </section>

        <div className="p-8 sm:p-10 rounded-3xl bg-heritage-charcoal text-heritage-beige text-center space-y-5 border border-heritage-gold/35">
          <h3 className="font-serif text-3xl font-medium text-heritage-gold">
            Share Your Story in the Living Archive
          </h3>
          <p className="text-sm sm:text-base text-heritage-beige/85 max-w-xl mx-auto font-sans">
            Share a family recollection, photograph, or interview to help preserve community knowledge for future generations.
          </p>
          <div>
            <Link
              href="/share-story"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider transition-colors"
            >
              <span>Share Your Story</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
