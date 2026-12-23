import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sun } from 'lucide-react';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';

export default function IntroZoroastrianism() {
  return (
    <section className="py-20 lg:py-24 bg-heritage-beige text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Visual Frame */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-warm-lg bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold/40">
              <CulturalPlaceholderVisual
                title="Zoroastrian Heritage Visual"
                subtitle="Awaiting archival photograph or historical manuscript image"
                label="Editorial Visual Placeholder"
                className="h-64"
                variant="sacred"
              />
              <div className="p-6 bg-heritage-overlay space-y-3 border-t border-heritage-gold/25">
                <div className="flex items-center gap-2 text-heritage-gold font-display text-xs uppercase tracking-widest">
                  <Sun className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
                  <span>The Gathas of Zarathustra</span>
                </div>
                <blockquote className="font-serif italic text-base text-heritage-beige/95 leading-relaxed">
                  &ldquo;May Ahura Mazda grant happiness to the person through whom happiness comes to any other.&rdquo;
                </blockquote>
                <p className="text-xs text-heritage-gold font-display uppercase tracking-widest text-right">
                  Yasna 43.1 (Avesta.org)
                </p>
              </div>
            </div>
          </div>

          {/* Exposition */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-heritage-beige-dark text-heritage-red font-display text-xs uppercase tracking-widest">
              Ancient Iranian Origins
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal leading-tight">
              What is Zoroastrianism?
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-heritage-charcoal/85 leading-relaxed font-sans">
              <p>
                Founded in ancient Iran by the prophet <strong>Zarathustra</strong> (known in Greek as <em>Zoroaster</em>), Zoroastrianism is widely recognised as one of the world&apos;s oldest continuously practised ethical religions with strong monotheistic foundations, though scholars note that its early dualistic cosmology remains a subject of academic discussion.
              </p>
              <p>
                At its heart stands <strong>Ahura Mazda</strong> (the &ldquo;Wise Lord&rdquo;), the uncreated source of cosmic order, truth (<em>Asha</em>), and light. Humanity is invited to exercise free will and serve as active partners in upholding good over deceit (<em>Druj</em>).
              </p>
              <p>
                Zarathustra&apos;s teachings centre on a clear, practical ethical framework woven into daily life:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-heritage-beige-dark/55 border border-heritage-gold/45 text-center">
                <span className="block font-serif text-xl font-medium text-heritage-charcoal">Humata</span>
                <span className="font-display text-xs text-heritage-red uppercase tracking-wider">Good Thoughts</span>
              </div>
              <div className="p-4 rounded-xl bg-heritage-beige-dark/55 border border-heritage-gold/45 text-center">
                <span className="block font-serif text-xl font-medium text-heritage-charcoal">Hukhta</span>
                <span className="font-display text-xs text-heritage-red uppercase tracking-wider">Good Words</span>
              </div>
              <div className="p-4 rounded-xl bg-heritage-beige-dark/55 border border-heritage-gold/45 text-center">
                <span className="block font-serif text-xl font-medium text-heritage-charcoal">Huvarshta</span>
                <span className="font-display text-xs text-heritage-red uppercase tracking-wider">Good Deeds</span>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/zoroastrianism"
                className="inline-flex items-center gap-2 font-display uppercase tracking-wider text-sm text-heritage-red hover:text-heritage-red-dark group"
              >
                <span>Explore All Zoroastrian Beliefs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
