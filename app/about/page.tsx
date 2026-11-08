import React from 'react';
import Link from 'next/link';
import { Compass, GraduationCap, Heart, ShieldCheck, Sparkles, BookOpen, User, Mail, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About The Last Words – Generations Exchange',
  description: 'Learn about the student-led cultural initiative to bridge generations and preserve Zoroastrian and Parsi heritage through digital oral storytelling.',
};

export default function AboutPage() {
  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Preservation Mission</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            About The Last Words
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-parsi-gold-light">
            Generations Exchange
          </p>

          <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-2xl mx-auto leading-relaxed font-sans">
            A digital storytelling sanctuary bridging the knowledge of community elders with the technological curiosity of youth.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        
        {/* Section 1: The Core Purpose */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
              The Motivation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Why We Created This Platform
            </h2>
            <div className="space-y-4 text-base text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                The Parsi and Zoroastrian community has survived migrations, demographic declines, and diaspora dispersion for over a thousand years. However, in our rapidly digitalized world, young Zoroastrians often grow up without daily access to grandparents or community elders who carry the nuances of ritual, liturgical pronunciation, and family oral lore.
              </p>
              <p>
                <strong>The Last Words – Generations Exchange</strong> was designed to serve two complementary audiences:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2 text-sm text-parsi-indigo/80">
                <li><strong>For younger community members:</strong> A modern, beautiful, and accessible reference to explore their ancestral identity, understand rituals, and hear lived memories.</li>
                <li><strong>For visitors worldwide:</strong> An authentic cultural museum introducing the history, philosophy, and contributions of Zoroastrianism with nuance and respect.</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-parsi-indigo text-parsi-ivory border-2 border-parsi-gold/30 shadow-warm space-y-4">
              <div className="w-12 h-12 rounded-full bg-parsi-orange/20 border border-parsi-orange flex items-center justify-center text-parsi-gold">
                <Heart className="w-6 h-6 fill-current text-parsi-orange" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-parsi-gold">
                Intergenerational Covenant
              </h3>
              <p className="text-xs sm:text-sm text-parsi-ivory/80 leading-relaxed font-sans">
                &ldquo;Oral history is not simply the recording of factual events; it is the transmission of emotional resilience, cultural humor, and moral clarity across generational boundaries.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Student Creator & Mentor Profile */}
        <section className="p-8 sm:p-12 rounded-3xl bg-parsi-beige/50 border border-parsi-beige-dark/60 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
              Project Team & Development
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Student Researcher & Creator
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Profile Card */}
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-gold/40 shadow-sm space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-serif text-2xl font-bold border-2 border-parsi-gold">
                  TG
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-parsi-indigo">Theia Ginwalla</h3>
                  <p className="text-xs text-parsi-orange font-semibold uppercase tracking-wider">
                    Student Researcher & Creator
                  </p>
                  <p className="text-xs text-parsi-indigo/60">B.Tech in CSE (AI)</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-parsi-indigo/80 leading-relaxed font-sans pt-2 border-t border-parsi-beige">
                <p>
                  <em>Creator Note (Editable):</em> &ldquo;Growing up surrounded by Parsi traditions, I noticed how quickly generational wisdom gets lost if not recorded intentionally. This project is my endeavor to combine full-stack computer science with cultural archiving so our community&apos;s elders are heard forever.&rdquo;
                </p>
              </div>

              <div className="p-3 rounded-xl bg-parsi-beige/40 text-[11px] text-parsi-indigo/70">
                ✏️ <em>Editable section: Theia can update her bio and personal reflections via the Admin dashboard or project configuration.</em>
              </div>
            </div>

            {/* Mentor Profile Card */}
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-parsi-orange text-parsi-ivory flex items-center justify-center font-serif text-2xl font-bold border-2 border-parsi-gold">
                  CG
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-parsi-indigo">Charan G</h3>
                  <p className="text-xs text-parsi-orange font-semibold uppercase tracking-wider">
                    AI/ML & Engineering Mentor
                  </p>
                  <p className="text-xs text-parsi-indigo/60">CreatED Mentorship Program</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-parsi-indigo/80 leading-relaxed font-sans pt-2 border-t border-parsi-beige">
                <p>
                  Guided the technical architecture, UI/UX design philosophy, responsive frontend engineering, database modeling with Supabase, and ethical data governance standards.
                </p>
                <p>
                  Focus: Empowering students to build production-grade, human-centered applications with engineering rigor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Ethical Archiving Principles */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
              Our Commitments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Ethical Standards & Oral Consent
            </h2>
            <p className="text-base text-parsi-indigo/70 font-sans max-w-3xl">
              Preserving cultural knowledge requires strict ethical guidelines to ensure dignity and privacy are maintained:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Informed Consent</h4>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                No story, photograph, or recording is ever published without explicit written confirmation and consent from the contributor.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <Sparkles className="w-6 h-6 text-parsi-orange" />
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Curator Review</h4>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                All visitor submissions enter a secure pending state until reviewed by administrators to prevent misinformation or misuse.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <BookOpen className="w-6 h-6 text-parsi-gold-dark" />
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Cultural Accuracy</h4>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                We clearly differentiate between poetic folklore and verified historical/archaeological documentation.
              </p>
            </div>
          </div>
        </section>

        {/* CTA to Contribute */}
        <div className="p-10 rounded-3xl bg-parsi-indigo text-parsi-ivory text-center space-y-6">
          <h3 className="font-serif text-3xl font-bold text-parsi-gold">
            Become Part of The Living Archive
          </h3>
          <p className="text-sm sm:text-base text-parsi-ivory/80 max-w-xl mx-auto font-sans">
            Whether you have memories of Navsari, old photographs of your family&apos;s Navjote, or reflections on living in the diaspora, we welcome your voice.
          </p>
          <div className="pt-2">
            <Link
              href="/share-story"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Submit a Family Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}

