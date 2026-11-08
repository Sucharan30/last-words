import React from 'react';
import Link from 'next/link';
import { Sparkles, Sun, Flame, BookOpen, Compass, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { beliefsData } from '@/lib/data/beliefsData';

export const metadata = {
  title: 'Understanding Zoroastrianism | The Last Words',
  description: 'An authoritative, editorial exploration of Zoroastrian theology, Zarathustra, Ahura Mazda, the Avesta scriptures, Faravahar symbolism, and sacred fire.',
};

export default function ZoroastrianismPage() {
  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header Banner */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-20 lg:py-28 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-parsi-indigo-deep/90 to-transparent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Sun className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Monotheistic Foundations</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-parsi-ivory leading-tight">
            Understanding Zoroastrianism
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-parsi-gold-light max-w-2xl mx-auto">
            The Living Flame of Ancient Iranian Wisdom
          </p>

          <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-3xl mx-auto leading-relaxed font-sans">
            Zoroastrianism (known historically as the <em>Mazdayasna</em> or &ldquo;Worship of Wisdom&rdquo;) is one of the world&apos;s most influential religious traditions, placing moral conscience, environmental reverence, and individual responsibility at the very center of existence.
          </p>
        </div>
      </section>

      {/* Main Editorial Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        
        {/* Section 1: Zarathustra & Historical Dawn */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              The Prophet & Reformer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Zarathustra: The Voice of the Gathas
            </h2>
            <div className="space-y-4 text-base text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                In the second millennium BCE, across the pastoral grasslands of Central Asia and eastern Iran, <strong>Zarathustra</strong> (known in western scholarship as Zoroaster) received a profound spiritual revelation.
              </p>
              <p>
                Rejecting the chaotic polytheism and animal sacrifices of his era, Zarathustra proclaimed that the universe is governed not by capricious tribal gods, but by a single, uncreated supreme intelligence: <strong>Ahura Mazda</strong> (The Lord of Wisdom).
              </p>
              <p>
                Zarathustra composed the <em>Gathas</em>—seventeen sublime poetic hymns that form the ancient core of Zoroastrian liturgy. In these verses, he urged humanity to abandon falsehood (<em>Druj</em>) and champion cosmic truth and order (<em>Asha</em>).
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-parsi-indigo p-6 text-parsi-ivory border-2 border-parsi-gold/30 shadow-warm space-y-4">
              <div className="flex items-center gap-2 text-parsi-gold text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-parsi-orange" />
                <span>The Gathic Revelation</span>
              </div>
              <blockquote className="font-serif italic text-base sm:text-lg text-parsi-ivory leading-relaxed">
                &ldquo;Listen with your ears to the best counsels; reflect upon them with a well-illumined mind. Let each one choose his creed for himself, each man and each woman, prior to the great judgment.&rdquo;
              </blockquote>
              <p className="text-xs text-parsi-gold font-sans uppercase tracking-widest text-right">
                — Yasna 30.2
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Ahura Mazda and Cosmic Harmony */}
        <section className="p-8 sm:p-12 rounded-3xl bg-parsi-beige/50 border border-parsi-beige-dark/60 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              Theology of Wisdom
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Ahura Mazda & The Amesha Spentas
            </h2>
            <p className="text-base text-parsi-indigo/80 leading-relaxed font-sans">
              Ahura Mazda is completely good, incapable of inflicting harm, vengeance, or sorrow. Unlike theological systems where the deity causes suffering as punishment, Zoroastrian philosophy attributes suffering to <em>Angra Mainyu</em> (the destructive mentality).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Vohu Manah</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">The Good Mind</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                The divine faculty through which humans perceive moral truth and exercise compassionate reasoning.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Asha Vahishta</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Supreme Righteousness</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                The cosmic order that keeps the stars in orbit and guides the human heart toward honesty and justice.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Khshathra Vairya</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Desirable Dominion</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                Righteous sovereign power utilized not to dominate, but to uplift the poor and protect the weak.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Spenta Armaiti</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Devotion & Earth</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                Humble piety and loving stewardship over the physical soil and fertile lands of the earth.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Haurvatat</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Wholeness & Waters</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                Spiritual completion, physical health, and the reverence of fresh, untainted running streams.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-parsi-ivory border border-parsi-gold/30 space-y-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">Ameretat</h4>
              <span className="text-xs font-semibold text-parsi-orange uppercase tracking-wider">Immortality & Plants</span>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed">
                Eternal life of the spirit and the flourishing abundance of the plant kingdom.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: The Avesta – Sacred Scriptures */}
        <section className="space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              Sacred Canonical Literature
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              The Avesta: Scriptures Preserved Through Memory
            </h2>
            <p className="text-base text-parsi-indigo/80 leading-relaxed font-sans max-w-3xl">
              The sacred texts of Zoroastrianism are collectively known as the <strong>Avesta</strong>, composed in an archaic eastern Iranian language closely related to Vedic Sanskrit. Because writing was initially viewed with caution, the scriptures were memorized and recited verbatim by generational lineages of priests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <h3 className="font-serif text-xl font-bold text-parsi-indigo">1. The Yasna</h3>
              <p className="text-sm text-parsi-indigo/70 leading-relaxed">
                The primary liturgical ceremony comprising 72 chapters, containing the central Gathas of Zarathustra recited daily during sacred fire rites.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <h3 className="font-serif text-xl font-bold text-parsi-indigo">2. The Yashts</h3>
              <p className="text-sm text-parsi-indigo/70 leading-relaxed">
                Twenty-one devotional hymns praising divine entities (Yazatas) including Mithra (Covenant), Anahita (Waters), and Tishtrya (Rains).
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-2">
              <h3 className="font-serif text-xl font-bold text-parsi-indigo">3. The Khordeh Avesta</h3>
              <p className="text-sm text-parsi-indigo/70 leading-relaxed">
                The &ldquo;Smaller Avesta&rdquo; used by lay community members for daily personal devotions, Kusti prayers, and blessing rituals.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Symbolism of the Faravahar */}
        <section className="p-8 sm:p-12 rounded-3xl bg-parsi-indigo-deep text-parsi-ivory border-2 border-parsi-gold/40 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-gold">
              Iconography & Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-ivory">
              The Faravahar: Anatomy of Divine Glory
            </h2>
            <p className="text-sm sm:text-base text-parsi-ivory/80 font-sans">
              Carved on the ancient stone palaces of Persepolis and adornment on every Parsi Agiary, the Faravahar is the most recognized symbol of Zoroastrian heritage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-parsi-indigo/60 border border-parsi-gold/30 space-y-2">
              <div className="w-8 h-8 rounded-full bg-parsi-gold text-parsi-indigo font-bold flex items-center justify-center text-xs">
                1
              </div>
              <h4 className="font-serif text-base font-bold text-parsi-gold">The Elder Figure</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                Represents human wisdom, maturity of experience, and the veneration of ancestral guidance.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-parsi-indigo/60 border border-parsi-gold/30 space-y-2">
              <div className="w-8 h-8 rounded-full bg-parsi-gold text-parsi-indigo font-bold flex items-center justify-center text-xs">
                2
              </div>
              <h4 className="font-serif text-base font-bold text-parsi-gold">Three-Layered Wings</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                Symbolize the moral flight of the soul through Humata (Good Thoughts), Hukhta (Good Words), and Huvarshta (Good Deeds).
              </p>
            </div>

            <div className="p-5 rounded-xl bg-parsi-indigo/60 border border-parsi-gold/30 space-y-2">
              <div className="w-8 h-8 rounded-full bg-parsi-gold text-parsi-indigo font-bold flex items-center justify-center text-xs">
                3
              </div>
              <h4 className="font-serif text-base font-bold text-parsi-gold">The Central Ring</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                An unbroken circle denoting eternity: the immortal nature of the soul and the sacred covenant of loyalty.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-parsi-indigo/60 border border-parsi-gold/30 space-y-2">
              <div className="w-8 h-8 rounded-full bg-parsi-gold text-parsi-indigo font-bold flex items-center justify-center text-xs">
                4
              </div>
              <h4 className="font-serif text-base font-bold text-parsi-gold">Dual Lower Ribbons</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                Represent the two opposing choices: Spenta Mainyu (constructive spirit) and Angra Mainyu (destructive spirit).
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: The Sacred Fire (Atash) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              Spiritual Center of Prayer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              Atash: Why Fire Is Not An Idol
            </h2>
            <div className="space-y-4 text-base text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                A common misconception held by outside observers is that Zoroastrians &ldquo;worship fire&rdquo;. In truth, Zoroastrians worship <strong>Ahura Mazda alone</strong>.
              </p>
              <p>
                Fire is reverenced as the purest physical medium—it always reaches upward, cannot be contaminated without being extinguished, gives warmth and light without discrimination, and requires constant spiritual care and fuel.
              </p>
              <p>
                When a Zoroastrian stands before the glowing embers of an Atash Behram in Udvada or Mumbai, the flame serves as a mirror of the conscience: encouraging the worshipper to keep their own thoughts as radiant and pure as the sacred fire.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/traditions/sacred-fire"
                className="inline-flex items-center gap-2 font-semibold text-parsi-orange hover:text-parsi-orange-hover text-sm uppercase tracking-wider group"
              >
                <span>Read Detail Page on Atash Behram Consecration</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-warm-lg border border-parsi-gold/30">
              <img
                src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80"
                alt="Sacred Zoroastrian Fire Urn"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-wider text-parsi-gold font-semibold">
                  Iranshah Atash Behram
                </span>
                <p className="text-sm text-parsi-ivory/90 mt-1">
                  Udvada, Gujarat • The oldest continuously burning consecrated sacred fire in the Parsi tradition (1,200+ years).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation to Next Topic */}
        <div className="pt-8 border-t border-parsi-beige flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xs uppercase tracking-wider font-semibold text-parsi-indigo/70 hover:text-parsi-indigo"
          >
            ← Back to Homepage
          </Link>
          <Link
            href="/journey"
            className="px-6 py-3 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs uppercase tracking-wider font-semibold transition-all shadow-sm flex items-center gap-2"
          >
            <span>Continue: The Parsi Journey to India</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
}

