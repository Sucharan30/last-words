import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Sun, Flame, BookOpen } from 'lucide-react';

export default function IntroZoroastrianism() {
  return (
    <section className="py-20 lg:py-28 bg-parsi-ivory text-parsi-indigo border-b border-parsi-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Outer decorative border */}
              <div className="absolute -inset-4 rounded-3xl bg-parsi-beige/60 -rotate-1 border border-parsi-gold/40" />
              <div className="relative rounded-2xl overflow-hidden shadow-warm-lg bg-parsi-indigo-deep text-parsi-ivory border-2 border-parsi-gold/30">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
                  alt="Zoroastrian Ancient Heritage"
                  className="w-full h-80 object-cover opacity-85"
                />
                <div className="p-6 bg-parsi-indigo space-y-3">
                  <div className="flex items-center gap-2 text-parsi-gold text-xs font-semibold uppercase tracking-wider">
                    <Sun className="w-4 h-4 text-parsi-orange" />
                    <span>One of Humanity&apos;s Oldest Monotheistic Faiths</span>
                  </div>
                  <blockquote className="font-serif italic text-sm text-parsi-ivory/90 leading-relaxed">
                    &ldquo;Happiness comes to him who brings happiness to others.&rdquo;
                  </blockquote>
                  <p className="text-[11px] text-parsi-gold font-sans uppercase tracking-widest text-right">
                    — From the Gathas of Zarathustra (Yasna 43.1)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text & Exposition Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parsi-beige text-parsi-orange text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ancient Iranian Heritage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-parsi-indigo tracking-tight leading-tight">
              What is Zoroastrianism?
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                Founded over three millennia ago in ancient Iran by the prophet <strong>Zarathustra</strong> (known in Greek as <em>Zoroaster</em>), Zoroastrianism is one of the world&apos;s earliest monotheistic and ethical belief systems.
              </p>
              <p>
                At its center is <strong>Ahura Mazda</strong>—the &ldquo;Wise Lord&rdquo;—the supreme creator of radiant cosmic order, goodness, and light. Zoroastrian cosmology envisions a profound spiritual struggle between truth and deception, inviting every human being to actively participate as a co-worker with the divine to heal the world.
              </p>
              <p>
                Rather than demanding passive obedience or rigid asceticism, Zarathustra taught an empowering moral triad that directs every conscious moment of life:
              </p>
            </div>

            {/* Threefold path highlight boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-parsi-ivory-light border border-parsi-gold/40 shadow-sm text-center">
                <span className="block font-serif text-lg font-bold text-parsi-indigo">Humata</span>
                <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Good Thoughts</span>
              </div>
              <div className="p-4 rounded-xl bg-parsi-ivory-light border border-parsi-gold/40 shadow-sm text-center">
                <span className="block font-serif text-lg font-bold text-parsi-indigo">Hukhta</span>
                <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Good Words</span>
              </div>
              <div className="p-4 rounded-xl bg-parsi-ivory-light border border-parsi-gold/40 shadow-sm text-center">
                <span className="block font-serif text-lg font-bold text-parsi-indigo">Huvarshta</span>
                <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Good Deeds</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/zoroastrianism"
                className="inline-flex items-center gap-2 font-semibold text-parsi-orange hover:text-parsi-orange-hover text-sm uppercase tracking-wider group"
              >
                <span>Read the Complete Guide to Zoroastrianism</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

