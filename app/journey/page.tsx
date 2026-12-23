import React from 'react';
import Link from 'next/link';
import { Landmark, Award, Compass, Ship, Info, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import InteractiveMigrationMap from '@/components/journey/InteractiveMigrationMap';

export const metadata = {
  title: 'The Parsi Journey | Persia to Gujarat | The Last Words',
  description:
    'Explore the migration from ancient Persia to Gujarat, the Qissa-i Sanjan, archaeological excavations at Sanjan, Gujarati cultural influences, and modern Parsi identity.',
};

export default function ParsiJourneyPage() {
  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Historical Migration and Integration"
        title="The Parsi Journey"
        subtitle="From Persia Across the Arabian Sea to Gujarat"
        description="Tracing how Zoroastrian refugees safeguarded an ancient Iranian tradition on the western coast of India, blending with Gujarati culture while preserving their sacred heritage."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-20">
        {/* Historiographical Distinction */}
        <section className="p-8 rounded-3xl bg-heritage-beige-dark/65 border border-heritage-gold/50 space-y-4">
          <div className="flex items-center gap-2 text-heritage-red font-display text-xs uppercase tracking-widest">
            <Info className="w-4 h-4" aria-hidden="true" />
            <span>Historical Evidence vs Traditional Accounts</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
            The Qissa-i Sanjan and Archaeological Research
          </h2>
          <div className="text-sm sm:text-base text-heritage-charcoal/85 leading-relaxed space-y-3 font-sans">
            <p>
              The traditional account of the migration is preserved in the <strong>Qissa-i Sanjan</strong> (&ldquo;Story of Sanjan&rdquo;), composed in Persian verse around 1599 CE by the priest Bahman Kaikobad in Navsari, several centuries after the events it recounts. Scholars therefore debate the precise arrival year (often cited as c. 716 CE, 785 CE, or 936 CE).
            </p>
            <p>
              Between 2002 and 2004, archaeological excavations at Sanjan in Gujarat uncovered an early-medieval trading port occupied from the late eighth through the fourteenth centuries CE, including Persian Gulf ceramics, coins, and an early Parsi <em>Dakhma</em> (Tower of Silence). Together, oral tradition and material evidence illuminate how the community took root in western India.
            </p>
          </div>
        </section>

        {/* Interactive Cartographic Reconstruction */}
        <section aria-label="Migration Map Section">
          <InteractiveMigrationMap />
        </section>

        {/* The Pact at Sanjan & Gujarati Influences */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
              Cultural Synthesis in Gujarat
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-charcoal">
              Jadi Rana and the Five Conditions
            </h2>
            <div className="space-y-4 text-base text-heritage-charcoal/85 leading-relaxed font-sans">
              <p>
                According to the <em>Qissa-i Sanjan</em>, the local Hindu ruler <strong>Jadi Rana</strong> granted asylum to the newcomers under five conditions of peaceful integration. A cherished later folk story recalls a priest stirring sugar into a brimful bowl of milk without spilling a drop, symbolising gentle blending and mutual enrichment.
              </p>
              <p>
                Over centuries in Gujarat, this compact shaped a distinctive Parsi cultural identity: adopting Gujarati as the everyday spoken tongue, integrating regional culinary spices and coastal seafood, and draping silk garments in the Gujarati style while maintaining Avestan prayers and fire temples.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {[
              {
                num: '1',
                title: 'Explanation of Faith',
                text: 'Priests explained Zoroastrian beliefs and sacred practices to the ruler.',
              },
              {
                num: '2',
                title: 'Adoption of Local Language',
                text: 'Gujarati became the community\'s everyday vernacular while Avestan remained liturgical.',
              },
              {
                num: '3',
                title: 'Adaptation of Dress',
                text: 'Women adopted the regional sari style, later evolving into richly embroidered Parsi Garas.',
              },
              {
                num: '4',
                title: 'Laying Down of Arms',
                text: 'The community pledged to surrender weapons and live peacefully.',
              },
              {
                num: '5',
                title: 'Weddings After Sunset',
                text: 'Marriage ceremonies were scheduled at dusk in accordance with local custom.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-xl bg-heritage-beige-dark/50 border border-heritage-gold/40 flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-full bg-heritage-charcoal text-heritage-gold flex items-center justify-center font-serif text-sm shrink-0 mt-0.5">
                  {item.num}
                </span>
                <p className="text-sm text-heritage-charcoal/85 font-sans">
                  <strong>{item.title}:</strong> {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Development in India */}
        <section className="p-8 sm:p-12 rounded-3xl bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold/40 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-gold">
              Civic and Intellectual Contributions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-beige">
              Growth of the Parsi Community in India
            </h2>
            <p className="text-sm sm:text-base text-heritage-beige/85 leading-relaxed font-sans">
              From agricultural settlements and priestly towns such as Navsari and Udvada to trading ports in Surat and Bombay, Parsis helped establish key institutions in modern India:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            <div className="p-5 rounded-2xl bg-heritage-overlay border border-heritage-gold/30 space-y-2">
              <Landmark className="w-6 h-6 text-heritage-orange" aria-hidden="true" />
              <h4 className="font-display text-base text-heritage-gold">Dadabhai Naoroji</h4>
              <p className="text-xs text-heritage-beige/80 leading-relaxed font-sans">
                Educator, economist, and political leader who became the first Asian elected to the British Parliament (1892).
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-heritage-overlay border border-heritage-gold/30 space-y-2">
              <Award className="w-6 h-6 text-heritage-gold" aria-hidden="true" />
              <h4 className="font-display text-base text-heritage-gold">Jamsetji Tata</h4>
              <p className="text-xs text-heritage-beige/80 leading-relaxed font-sans">
                Industrialist and philanthropist whose initiatives laid foundations for Indian steel, hydroelectricity, and scientific research.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-heritage-overlay border border-heritage-gold/30 space-y-2">
              <Compass className="w-6 h-6 text-heritage-orange" aria-hidden="true" />
              <h4 className="font-display text-base text-heritage-gold">Dr Homi J. Bhabha</h4>
              <p className="text-xs text-heritage-beige/80 leading-relaxed font-sans">
                Theoretical physicist who founded the Tata Institute of Fundamental Research and led India&apos;s early nuclear programme.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-heritage-overlay border border-heritage-gold/30 space-y-2">
              <Ship className="w-6 h-6 text-heritage-gold" aria-hidden="true" />
              <h4 className="font-display text-base text-heritage-gold">Wadia Shipbuilders</h4>
              <p className="text-xs text-heritage-beige/80 leading-relaxed font-sans">
                Master shipwrights in Surat and Bombay whose teak vessels sailed across oceans from the eighteenth century onward.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="pt-8 border-t border-heritage-beige-dark flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/zoroastrianism"
            className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80 hover:text-heritage-red"
          >
            &larr; Previous: Understanding Zoroastrianism
          </Link>
          <Link
            href="/traditions"
            className="px-6 py-3 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <span>Explore Customs and Traditions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
