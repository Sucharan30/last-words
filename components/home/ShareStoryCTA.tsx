import React from 'react';
import Link from 'next/link';
import { Sparkles, HeartHandshake, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';

export default function ShareStoryCTA() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-to-br from-parsi-indigo-deep via-parsi-indigo to-parsi-indigo-deep text-parsi-ivory relative overflow-hidden">
      {/* Decorative Warm Elements */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-parsi-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-parsi-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-parsi-indigo-light/80 border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
          <HeartHandshake className="w-3.5 h-3.5 text-parsi-orange" />
          <span>Intergenerational Archive</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-parsi-ivory max-w-3xl mx-auto leading-tight">
          Every Grandmother&apos;s Recipe, Every Grandfather&apos;s Memory Deserves to Live Forever
        </h2>

        <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-2xl mx-auto leading-relaxed font-sans">
          The Parsi community has sustained its wisdom across oceans and centuries through oral storytelling. Do not let your family&apos;s memories fade into silence. Share a story, an elder interview, or a photograph to be preserved in The Last Words digital archive.
        </p>

        {/* Reassurance Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-parsi-gold-light max-w-xl mx-auto pt-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Curator Reviewed & Approved</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Strict Privacy & Consent First</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Optional Contributor Anonymity</span>
          </span>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/share-story"
            className="px-8 py-4 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-parsi-orange/30 flex items-center gap-2 group"
          >
            <span>Share Your Family Story</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/stories"
            className="px-6 py-4 rounded-full bg-parsi-indigo/80 hover:bg-parsi-indigo text-parsi-gold hover:text-white border border-parsi-gold/30 font-semibold text-xs uppercase tracking-wider transition-all"
          >
            Read Community Archive
          </Link>
        </div>

      </div>
    </section>
  );
}

