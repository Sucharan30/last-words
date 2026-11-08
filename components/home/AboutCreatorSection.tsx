import React from 'react';
import Link from 'next/link';
import { Compass, GraduationCap, Heart, ArrowRight, UserCheck } from 'lucide-react';

export default function AboutCreatorSection() {
  return (
    <section className="py-20 lg:py-24 bg-parsi-ivory text-parsi-indigo border-b border-parsi-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Creator Profile Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -inset-3 rounded-3xl bg-parsi-gold/20 -rotate-2 border border-parsi-gold/30" />
              <div className="relative rounded-2xl overflow-hidden bg-parsi-indigo-deep text-parsi-ivory border-2 border-parsi-gold/40 shadow-warm-lg">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt="Theia Ginwalla - Student Creator & Cultural Researcher"
                  className="w-full h-80 object-cover object-top opacity-90"
                />
                <div className="p-6 bg-parsi-indigo space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-parsi-gold">Theia Ginwalla</h3>
                    <span className="text-[11px] uppercase tracking-wider text-parsi-orange font-semibold">
                      Student Creator
                    </span>
                  </div>
                  <p className="text-xs text-parsi-ivory/80">
                    B.Tech in CSE (AI) Student & Cultural Heritage Advocate
                  </p>
                  <p className="text-[11px] text-parsi-gold-light/70 pt-1 border-t border-parsi-indigo-light">
                    Guided by Charan G (AI/ML Mentor)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Exposition Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parsi-beige text-parsi-orange text-xs font-semibold uppercase tracking-widest">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>The Vision Behind The Project</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-indigo">
              Bridging Generations Through Digital Memory
            </h2>

            <div className="space-y-4 text-base text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                <em>The Last Words – Generations Exchange</em> was born out of a personal realization: while younger generations are deeply connected to technology, the oral histories, nuances of rituals, and personal triumphs of our community elders are slipping away unrecorded.
              </p>
              <p className="editorial-quote pl-8 py-1 italic font-serif text-lg text-parsi-indigo/90">
                &ldquo;Every time an elder passes away without having their memories recorded, an entire library of cultural wisdom is lost to the world. This website exists so those voices echo forward forever.&rdquo;
              </p>
              <p>
                This project combines modern web engineering, interactive storytelling, and ethical digital archiving to allow community members and external visitors alike to discover, learn, and celebrate Zoroastrian heritage.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs uppercase tracking-wider font-semibold transition-all shadow-sm group"
              >
                <span>Read Full Project Mission & Scope</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

