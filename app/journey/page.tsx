'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Ship, MapPin, Anchor, Landmark, Award, ArrowRight, Info, BookOpen } from 'lucide-react';

const routeStops = [
  {
    id: 'khorasan',
    city: 'Khorasan & Pars',
    region: 'Ancient Persia (Modern Iran)',
    era: 'c. 7th – 8th Century CE',
    description: 'Following the collapse of the Sasanian dynasty, faithful Zoroastrian families sought refuge in the mountainous provinces of Khorasan and later moved south toward the Persian Gulf port of Hormuz to escape religious persecution and preserve their liturgical manuscripts.',
    coordinates: '36.2972° N, 59.6067° E',
    type: 'origin',
  },
  {
    id: 'hormuz',
    city: 'Island of Hormuz',
    region: 'Strait of Hormuz',
    era: 'c. 8th Century CE',
    description: 'At the bustling port of Hormuz, the refugees stayed for fifteen years. Recognizing ongoing regional instability, community leaders prepared wooden seafaring dhows to embark on a hazardous voyage across the Arabian Sea.',
    coordinates: '27.0600° N, 56.4500° E',
    type: 'transit',
  },
  {
    id: 'diu',
    city: 'Isle of Diu',
    region: 'Kathiawar Peninsula, Gujarat',
    era: 'c. 917 – 936 CE',
    description: 'The dhows reached the island outpost of Diu off the southern tip of Gujarat. They lived here for nearly nineteen years before reading astronomical omens and seeking a permanent sovereign haven on the mainland of western India.',
    coordinates: '20.7144° N, 70.9874° E',
    type: 'transit',
  },
  {
    id: 'sanjan',
    city: 'Sanjan Port',
    region: 'Southern Gujarat, India',
    era: 'c. 936 CE (Historical Debate: 8th–10th Cent.)',
    description: 'The historic landing under the leadership of Dastur Neryosang Dhaval. Local ruler Jadi Rana granted sanctuary after the famous dialogue of the milk bowl and five negotiated conditions.',
    coordinates: '20.2000° N, 72.8000° E',
    type: 'destination',
  },
  {
    id: 'navsari-mumbai',
    city: 'Navsari, Surat & Bombay',
    region: 'Maharashtra & Gujarat',
    era: '16th – 20th Century CE',
    description: 'Parsis became prominent agriculturalists, shipbuilders (Wadia master shipwrights), textile industrialists (Tata, Petit), and civic leaders, founding hospitals, universities, and public libraries.',
    coordinates: '18.9220° N, 72.8347° E',
    type: 'settlement',
  },
];

export default function ParsiJourneyPage() {
  const [selectedStop, setSelectedStop] = useState(routeStops[3]); // default to Sanjan

  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-parsi-indigo-deep/90 to-transparent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Historical Migration & Assimilation</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-parsi-ivory leading-tight">
            The Parsi Journey
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-parsi-gold-light max-w-2xl mx-auto">
            From the Ancient Plateau of Persia to the Shores of Sanjan
          </p>

          <p className="text-base sm:text-lg text-parsi-ivory/80 max-w-3xl mx-auto leading-relaxed font-sans">
            How a courageous maritime exodus gave birth to a resilient community that enriched India while preserving an unbroken three-thousand-year spiritual lineage.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">

        {/* Section 1: History vs Tradition (Important Requirement!) */}
        <section className="p-8 rounded-3xl bg-parsi-beige/60 border border-parsi-gold/40 space-y-4">
          <div className="flex items-center gap-2 text-parsi-orange font-semibold text-xs uppercase tracking-widest">
            <Info className="w-4 h-4" />
            <span>Historiographical Note: Evidence vs Traditional Lore</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-parsi-indigo">
            The Qissa-i Sanjan and Historical Archaeology
          </h2>
          <div className="text-sm sm:text-base text-parsi-indigo/80 leading-relaxed space-y-3 font-sans">
            <p>
              Much of what is traditionally celebrated regarding the migration is recorded in the <strong>Qissa-i Sanjan</strong> (The Story of Sanjan), an epic Persian verse poem composed in 1599 CE by the Parsi priest <strong>Bahman Kaikobad</strong> in Navsari—several centuries after the events occurred.
            </p>
            <p>
              While modern historians and archaeologists have uncovered Parsi burial towers (Dakhmas), coin hoards, and glazed Persian ceramic fragments in Sanjan that confirm 8th-to-10th-century maritime trade between the Persian Gulf and Gujarat, scholars distinguish between the poetic symbolism of the <em>Qissa</em> and verified archaeological datings. Both narrative tradition and physical history speak with reverence of this peaceful integration.
            </p>
          </div>
        </section>

        {/* Section 2: Interactive Migration Route Map Component */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
                Interactive Migration Path
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
                The Maritime Route Across the Arabian Sea
              </h2>
              <p className="text-sm text-parsi-indigo/70 font-sans">
                Click on each waypoint below to explore the historic milestones of the voyage.
              </p>
            </div>
            <div className="text-xs font-mono text-parsi-orange font-semibold bg-parsi-beige px-3 py-1.5 rounded-lg border border-parsi-gold/30">
              Interactive Route Viewer
            </div>
          </div>

          {/* Interactive Route Navigation Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {routeStops.map((stop, idx) => {
              const isSelected = selectedStop.id === stop.id;
              return (
                <button
                  key={stop.id}
                  onClick={() => setSelectedStop(stop)}
                  className={`p-4 rounded-xl text-left transition-all border ${
                    isSelected
                      ? 'bg-parsi-indigo text-parsi-gold border-parsi-gold shadow-md'
                      : 'bg-parsi-ivory text-parsi-indigo border-parsi-beige-dark/50 hover:border-parsi-gold hover:bg-parsi-beige/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-serif font-bold opacity-80 mb-1">
                    <span>Stop 0{idx + 1}</span>
                    <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-parsi-orange' : 'text-parsi-indigo/50'}`} />
                  </div>
                  <h4 className="font-serif text-base font-bold leading-tight">{stop.city}</h4>
                  <p className={`text-[11px] mt-1 line-clamp-1 ${isSelected ? 'text-parsi-ivory/80' : 'text-parsi-indigo/60'}`}>
                    {stop.era}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Waypoint Card & Map Visualizer */}
          <div className="rounded-3xl overflow-hidden bg-parsi-indigo-deep text-parsi-ivory border-2 border-parsi-gold/40 shadow-xl grid grid-cols-1 lg:grid-cols-12">
            
            {/* Visual Route Placeholder */}
            <div className="lg:col-span-5 relative min-h-[300px] overflow-hidden bg-parsi-indigo">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
                alt={selectedStop.city}
                className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-transparent to-black/30 p-6 flex flex-col justify-between">
                <div className="inline-block px-3 py-1 rounded-full bg-parsi-indigo-deep/90 text-parsi-gold text-xs font-semibold border border-parsi-gold/30">
                  Coordinates: {selectedStop.coordinates}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
                    {selectedStop.region}
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    {selectedStop.city}
                  </h3>
                </div>
              </div>
            </div>

            {/* Description & Narrative */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-parsi-gold text-xs font-semibold uppercase tracking-wider">
                <Anchor className="w-4 h-4 text-parsi-orange" />
                <span>Historical Era: {selectedStop.era}</span>
              </div>
              <p className="text-base sm:text-lg text-parsi-ivory/90 leading-relaxed font-sans">
                {selectedStop.description}
              </p>
              <div className="pt-2 text-xs text-parsi-gold-light/75 flex items-center gap-1.5 border-t border-parsi-indigo-light">
                <Info className="w-4 h-4 text-parsi-orange shrink-0" />
                <span>Map architecture designed for seamless future vector GIS mapping integration.</span>
              </div>
            </div>

          </div>
        </section>

        {/* Section 3: The Famous Pact with King Jadi Rana */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-orange">
              The Five Conditions of Sanjan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-indigo">
              The Sugar in Milk & Sacred Conditions
            </h2>
            <div className="space-y-4 text-base text-parsi-indigo/80 leading-relaxed font-sans">
              <p>
                According to the <em>Qissa-i Sanjan</em>, when the Zoroastrian refugees arrived on the shores of Gujarat, the local Hindu king, <strong>Jadi Rana</strong>, was cautious about welcoming a large armed population into his kingdom.
              </p>
              <p>
                He sent a brass vessel full to the brim with milk, indicating the land was completely full. The wise Zoroastrian head priest took a spoonful of sugar and stirred it into the milk without causing it to overflow, declaring:
              </p>
              <blockquote className="p-4 rounded-xl bg-parsi-beige/50 border-l-4 border-parsi-orange italic font-serif text-parsi-indigo text-lg">
                &ldquo;Like sugar dissolving into milk, we shall blend into your land in harmony, bringing sweetness without displacing anyone.&rdquo;
              </blockquote>
              <p>
                The king, deeply moved, granted asylum under five mutually agreed conditions:
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="p-4 rounded-xl bg-parsi-ivory border border-parsi-gold/30 shadow-sm flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
              <p className="text-sm text-parsi-indigo/80"><strong>Explanation of Religion:</strong> The priests explained Zoroastrian tenets to the king and royal assembly.</p>
            </div>
            <div className="p-4 rounded-xl bg-parsi-ivory border border-parsi-gold/30 shadow-sm flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
              <p className="text-sm text-parsi-indigo/80"><strong>Adoption of Gujarati Language:</strong> They agreed to adopt the local language of Gujarat for daily affairs while preserving Avestan in liturgy.</p>
            </div>
            <div className="p-4 rounded-xl bg-parsi-ivory border border-parsi-gold/30 shadow-sm flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">3</span>
              <p className="text-sm text-parsi-indigo/80"><strong>Attire Adaptation:</strong> Women adopted the graceful Gujarati saree style, creating the iconic Parsi Gara and Tor draped over the right shoulder.</p>
            </div>
            <div className="p-4 rounded-xl bg-parsi-ivory border border-parsi-gold/30 shadow-sm flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">4</span>
              <p className="text-sm text-parsi-indigo/80"><strong>Surrender of Weapons:</strong> The community agreed to lay down arms and live in peace as loyal subjects.</p>
            </div>
            <div className="p-4 rounded-xl bg-parsi-ivory border border-parsi-gold/30 shadow-sm flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">5</span>
              <p className="text-sm text-parsi-indigo/80"><strong>Weddings at Dusk:</strong> In accordance with local custom, wedding celebrations were held after sunset.</p>
            </div>
          </div>
        </section>

        {/* Section 4: Modern Parsi Identity & Enduring Contribution */}
        <section className="p-8 sm:p-12 rounded-3xl bg-parsi-indigo text-parsi-ivory border border-parsi-gold/30 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-parsi-gold">
              Legacy of Modern India
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-parsi-ivory">
              From Sanjan to the Architects of Modern India
            </h2>
            <p className="text-sm sm:text-base text-parsi-ivory/80 leading-relaxed font-sans">
              Despite remaining a microscopic minority (today comprising fewer than 60,000 members in India), the Parsi community has made disproportionate contributions to the nation&apos;s science, industry, education, jurisprudence, and philanthropy:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-parsi-indigo-deep border border-parsi-gold/20 space-y-2">
              <Landmark className="w-6 h-6 text-parsi-orange" />
              <h4 className="font-serif text-base font-bold text-parsi-gold">Dadabhai Naoroji</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                The &ldquo;Grand Old Man of India&rdquo;, first Indian elected to the British Parliament, who laid the intellectual foundations of Indian freedom.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-parsi-indigo-deep border border-parsi-gold/20 space-y-2">
              <Award className="w-6 h-6 text-parsi-gold" />
              <h4 className="font-serif text-base font-bold text-parsi-gold">Jamsetji Tata</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                Pioneering visionary behind India&apos;s modern steel, clean hydroelectric energy, hospitality, and the Indian Institute of Science.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-parsi-indigo-deep border border-parsi-gold/20 space-y-2">
              <Compass className="w-6 h-6 text-parsi-orange" />
              <h4 className="font-serif text-base font-bold text-parsi-gold">Dr. Homi Bhabha</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                The nuclear physicist who founded the Tata Institute of Fundamental Research and fathered India&apos;s atomic energy program.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-parsi-indigo-deep border border-parsi-gold/20 space-y-2">
              <Ship className="w-6 h-6 text-parsi-gold" />
              <h4 className="font-serif text-base font-bold text-parsi-gold">Field Marshal Manekshaw</h4>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                Beloved military legend and India&apos;s first Field Marshal, renowned for his courage, integrity, and quick-witted charisma.
              </p>
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-parsi-beige flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/zoroastrianism"
            className="text-xs uppercase tracking-wider font-semibold text-parsi-indigo/70 hover:text-parsi-indigo"
          >
            ← Previous: Understanding Zoroastrianism
          </Link>
          <Link
            href="/traditions"
            className="px-6 py-3 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs uppercase tracking-wider font-semibold transition-all shadow-sm flex items-center gap-2"
          >
            <span>Explore Customs & Traditions Archive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
}
