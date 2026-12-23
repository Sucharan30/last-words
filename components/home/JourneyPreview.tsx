import React from 'react';
import Link from 'next/link';
import { Compass, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export default function JourneyPreview() {
  const timelineMilestones = [
    {
      period: '7th to 8th Century CE',
      title: 'Khorasan and Departure from Persia',
      description:
        'Following the fall of the Sasanian Empire, Zoroastrian communities safeguarded sacred manuscripts and fire before moving south toward Hormuz.',
    },
    {
      period: 'c. 8th to 10th Century CE',
      title: 'Maritime Crossing via Diu',
      description:
        'Sailing across the Arabian Sea, refugees stayed at Diu off the Kathiawar coast before seeking sanctuary on the Gujarat mainland.',
    },
    {
      period: 'Debated (c. 716 or 936 CE)',
      title: 'Landing at Sanjan and Jadi Rana',
      description:
        'The 1599 poem Qissa-i Sanjan recounts arrival at Sanjan, while 2002 to 2004 archaeological digs confirm an active 8th to 14th century port and early Dakhma.',
    },
    {
      period: '16th to 20th Century CE',
      title: 'Navsari, Surat and Bombay',
      description:
        'The community grew across Gujarat and Mumbai, contributing to shipbuilding, commerce, science, civic institutions, and education.',
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-heritage-charcoal text-heritage-beige relative overflow-hidden border-b-2 border-heritage-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-overlay border border-heritage-gold/35 text-heritage-gold font-display text-xs uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
            <span>Historical Migration</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-beige">
            The Parsi Journey: Persia to Gujarat
          </h2>
          <p className="text-base sm:text-lg text-heritage-beige/85 leading-relaxed font-sans">
            Explore the sea voyage recorded in the Qissa-i Sanjan alongside verified archaeological findings from the early-medieval port of Sanjan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-heritage-overlay border-2 border-heritage-gold/35 space-y-4">
              <div className="flex items-center gap-2 text-heritage-gold font-display text-xs uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
                <span>Historical Route Overview</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-beige">
                Khorasan &rarr; Hormuz &rarr; Diu &rarr; Sanjan
              </h3>
              <p className="text-sm text-heritage-beige/80 leading-relaxed font-sans">
                Our interactive cartographic reconstruction traces each stage of the maritime crossing, clearly distinguishing oral-poetic tradition from excavated historical evidence.
              </p>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider transition-colors"
              >
                <span>Open Interactive Migration Map</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="p-5 rounded-xl bg-heritage-overlay/70 border border-heritage-gold/25 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-heritage-red/30 border border-heritage-gold/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-sm uppercase tracking-wider text-heritage-gold">
                  The Folk Tradition of &ldquo;Sugar in Milk&rdquo;
                </h4>
                <p className="text-xs text-heritage-beige/80 leading-relaxed font-sans">
                  In popular community memory, when ruler Jadi Rana sent a full bowl of milk to signify a crowded kingdom, a Parsi priest stirred in sugar without spilling a drop, pledging peaceful coexistence and enrichment.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {timelineMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-4 rounded-xl bg-heritage-overlay/80 border border-heritage-gold/25 hover:border-heritage-gold/60 transition-colors"
              >
                <div className="flex flex-col items-center">
                  <span className="w-8 h-8 rounded-full bg-heritage-charcoal text-heritage-gold border border-heritage-gold/50 flex items-center justify-center text-xs font-serif font-medium">
                    0{idx + 1}
                  </span>
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base text-heritage-gold">
                      {milestone.title}
                    </h4>
                    <span className="text-xs font-mono text-heritage-orange">
                      {milestone.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-heritage-beige/80 leading-relaxed font-sans">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
