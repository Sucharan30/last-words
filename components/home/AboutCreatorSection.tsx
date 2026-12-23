import React from 'react';
import Link from 'next/link';
import { GraduationCap, ArrowRight } from 'lucide-react';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';

export default function AboutCreatorSection() {
  return (
    <section className="py-20 lg:py-24 bg-heritage-beige text-heritage-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Creator Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:max-w-none rounded-2xl overflow-hidden bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold/45 shadow-warm-lg">
              <CulturalPlaceholderVisual
                title="Portrait of Theia Ginwalla"
                subtitle="Creator portrait placeholder awaiting photograph from Theia Ginwalla"
                label="Creator Portrait Slot"
                className="h-72"
                variant="portrait"
              />
              <div className="p-6 bg-heritage-overlay space-y-1.5 border-t border-heritage-gold/25">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-heritage-gold">
                    Theia Ginwalla
                  </h3>
                  <span className="font-display text-xs uppercase tracking-wider text-heritage-orange">
                    Project Creator
                  </span>
                </div>
                <p className="text-xs text-heritage-beige/80 font-sans">
                  Site Admin: Theia Ginwalla
                </p>
              </div>
            </div>
          </div>

          {/* Exposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-beige-dark text-heritage-red font-display text-xs uppercase tracking-widest">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>About the Creator</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal">
              Created by Theia Ginwalla
            </h2>

            <div className="space-y-4 text-base text-heritage-charcoal/85 leading-relaxed font-sans">
              <p>
                <strong>The Last Words: Generations Exchange</strong> was initiated by Theia Ginwalla to connect younger community members with the wisdom, memories, prayers, and cultural practices of elders before lived oral histories fade away.
              </p>
              <div className="p-5 rounded-xl bg-heritage-beige-dark/55 border-l-4 border-heritage-red text-sm text-heritage-charcoal/85 italic font-serif">
                Editorial placeholder: Theia Ginwalla will add her personal reflection here describing her connection to Parsi and Zoroastrian heritage and what inspired this archive.
              </div>
              <p>
                Designed as both a cultural resource for visitors worldwide and a living oral archive for families, every contribution is preserved with respect, consent, and historical clarity.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider transition-colors shadow-sm group"
              >
                <span>Read About the Project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
