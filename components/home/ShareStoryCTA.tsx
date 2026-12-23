import React from 'react';
import Link from 'next/link';
import { HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ShareStoryCTA() {
  return (
    <section className="py-20 lg:py-24 bg-heritage-charcoal text-heritage-beige relative overflow-hidden border-b-2 border-heritage-gold/30">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(232, 115, 26, 0.3), transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-7">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-heritage-overlay border border-heritage-gold/40 text-heritage-gold font-display text-xs uppercase tracking-widest">
          <HeartHandshake className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
          <span>Intergenerational Oral Archive</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-heritage-beige max-w-3xl mx-auto leading-tight">
          Preserve a Family Memory, Photograph or Elder Interview
        </h2>

        <p className="text-base sm:text-lg text-heritage-beige/85 max-w-2xl mx-auto leading-relaxed font-sans">
          Share your family&apos;s stories, personal recollections, cherished recipes, or historical photographs so younger generations can learn directly from lived community experience.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-heritage-gold max-w-xl mx-auto pt-1">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
            <span>Reviewed by Site Admin: Theia Ginwalla</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
            <span>Informed Consent Required</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
            <span>Optional Name Anonymity</span>
          </span>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/share-story"
            className="px-8 py-4 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-sm uppercase tracking-wider transition-colors shadow-warm flex items-center gap-2 group"
          >
            <span>Share Your Story</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href="/stories"
            className="px-6 py-4 rounded-full bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-gold border border-heritage-gold/40 font-display text-xs uppercase tracking-wider transition-colors"
          >
            Browse Community Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
