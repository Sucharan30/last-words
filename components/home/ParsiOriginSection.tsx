import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function ParsiOriginSection() {
  return (
    <section className="py-20 lg:py-24 bg-heritage-beige text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-heritage-beige-dark text-heritage-red font-display text-xs uppercase tracking-widest">
              Etymology and Identity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal leading-tight">
              Origin and Meaning of the Term Parsi
            </h2>
            <div className="space-y-4 text-base text-heritage-charcoal/85 leading-relaxed font-sans">
              <p>
                The word <strong>Parsi</strong> derives from <em>Pārs</em> (Old Persian: <em>Pārsa</em>), the historic heartland in southwestern Iran from which the Achaemenid and Sasanian empires arose. Following the Arab conquest of Persia, the Arabic script shifted &ldquo;p&rdquo; to &ldquo;f&rdquo;, giving the modern province name <em>Fars</em> and language name <em>Farsi</em>.
              </p>
              <p>
                When Zoroastrian families migrated by sea to Gujarat between the eighth and tenth centuries CE to preserve their faith, local communities identified them geographically as <strong>Parsis</strong>, literally meaning <em>&ldquo;people from Pars (Persia)&rdquo;</em>.
              </p>
              <p>
                Historians also distinguish between the <strong>Parsis</strong>, descendants of those early medieval settlers who integrated into Gujarati society while preserving Avestan liturgy, and the <strong>Iranis</strong>, Zoroastrians who migrated to India later between the eighteenth and twentieth centuries.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark group"
              >
                <span>Follow the Migration from Persia to Gujarat</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-heritage-beige-dark/60 border border-heritage-gold/45 space-y-2">
              <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
                Old Persian Root
              </span>
              <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">
                Pārsa / Pārs
              </h3>
              <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans">
                The ancient southwestern province of Iran, home to Persepolis and royal Sasanian monuments.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-heritage-beige-dark/60 border border-heritage-gold/45 space-y-2">
              <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
                Geographic Meaning
              </span>
              <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">
                Parsi (&ldquo;Persian&rdquo;)
              </h3>
              <p className="text-sm text-heritage-charcoal/80 leading-relaxed font-sans">
                Identifies followers of Zoroastrianism whose ancestors arrived on India&apos;s western coast from Persia.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-heritage-charcoal text-heritage-beige border border-heritage-gold/40 space-y-2 sm:col-span-2">
              <div className="flex items-center gap-2 text-heritage-gold font-display text-xs uppercase tracking-widest">
                <BookOpen className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
                <span>Gujarati Cultural Synthesis</span>
              </div>
              <p className="text-sm text-heritage-beige/90 leading-relaxed font-sans">
                Over a millennium in Gujarat, Parsis adopted Gujarati as their everyday mother tongue, adapted coastal cuisine and wedding customs, and blended draped sarees with Persian silk embroidery, while safeguarding sacred Avestan prayers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
