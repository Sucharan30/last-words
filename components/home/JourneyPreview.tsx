import React from 'react';
import Link from 'next/link';
import { Compass, Ship, MapPin, ArrowRight, Clock, ShieldCheck } from 'lucide-react';

export default function JourneyPreview() {
  const timelineMilestones = [
    {
      period: 'c. 651 CE',
      title: 'Ancient Persia & Fall of the Sasanians',
      description: 'Zoroastrian families gathered sacred embers and manuscripts in Khorasan to safeguard their faith.',
    },
    {
      period: 'c. 750–936 CE',
      title: 'Voyage South to the Isle of Diu',
      description: 'Seeking maritime safety, refugee groups set sail aboard wooden dhows across the Arabian Sea.',
    },
    {
      period: 'c. 936 CE',
      title: 'Landing at Sanjan & King Jadi Rana',
      description: 'The historic arrival in Gujarat, leading to the legendary dialogue of "Sugar in Milk".',
    },
    {
      period: '12th–18th Century',
      title: 'Expansion to Navsari, Surat & Bombay',
      description: 'Parsis established trade, built schools and hospitals, and became pioneers of modern India.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-parsi-indigo-deep text-parsi-ivory relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-parsi-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parsi-indigo border border-parsi-gold/30 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-parsi-orange" />
            <span>The Great Exodus</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-ivory">
            The Parsi Journey: From Khorasan to Gujarat
          </h2>
          <p className="text-base sm:text-lg text-parsi-ivory/80 leading-relaxed font-sans">
            Centuries after the fall of the Sasanian Empire, Zoroastrian refugees set out on an extraordinary maritime voyage to preserve their sacred fire, arriving on the sunlit coast of western India.
          </p>
        </div>

        {/* Two-Column Interactive Layout: Map Visual Placeholder + Timeline Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Map-based Visual Placeholder */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border-2 border-parsi-gold/30 shadow-2xl bg-parsi-indigo/80">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
                alt="Ancient Sea Migration Map Placeholder"
                className="w-full h-80 object-cover opacity-60 mix-blend-screen"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-parsi-indigo-deep/60 to-transparent p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-parsi-gold text-xs uppercase tracking-widest font-semibold mb-2">
                  <MapPin className="w-4 h-4 text-parsi-orange" />
                  <span>Interactive Migration Route Placeholder</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-parsi-ivory">
                  Khorasan → Hormuz → Diu → Sanjan
                </h3>
                <p className="text-xs sm:text-sm text-parsi-ivory/70 mt-1">
                  Documented in the 1599 Persian chronicle <em>Qissa-i Sanjan</em> (The Story of Sanjan).
                </p>
              </div>
            </div>

            {/* Cultural Legend Callout */}
            <div className="p-5 rounded-xl bg-parsi-indigo/50 border border-parsi-gold/20 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-parsi-orange/20 border border-parsi-orange/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-parsi-gold" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-sm font-bold text-parsi-gold">The Legend of &ldquo;Sugar in Milk&rdquo;</h4>
                <p className="text-xs text-parsi-ivory/80 leading-relaxed font-sans">
                  When local ruler Jadi Rana presented a bowl of milk filled to the brim to signify no room remained, the Zoroastrian Dastur stirred a spoonful of sugar into the bowl without spilling a drop—promising to blend into India seamlessly and enrich it.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Timeline Preview */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              {timelineMilestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-xl bg-parsi-indigo/40 border border-parsi-indigo-light hover:border-parsi-gold/50 transition-colors"
                >
                  <div className="flex flex-col items-center">
                    <span className="w-8 h-8 rounded-full bg-parsi-indigo text-parsi-gold border border-parsi-gold/40 flex items-center justify-center text-xs font-bold font-serif">
                      0{idx + 1}
                    </span>
                    {idx < timelineMilestones.length - 1 && (
                      <span className="w-0.5 h-full bg-parsi-gold/20 my-1" />
                    )}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base font-bold text-parsi-gold">
                        {milestone.title}
                      </h4>
                      <span className="text-[11px] font-mono text-parsi-orange uppercase tracking-wider">
                        {milestone.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-parsi-ivory/70 leading-relaxed font-sans">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-all shadow-md group"
              >
                <span>Explore the Full Historical Journey & Animated Route</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

