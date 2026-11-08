'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Flame, Play, ArrowRight, Compass, Info, X } from 'lucide-react';

export default function HeroSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-parsi-indigo-deep text-parsi-ivory py-16 px-4 sm:px-6 lg:px-8">
      {/* Background Decorative Layer */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-parsi-indigo-deep/90 to-parsi-indigo-deep/70" />
      
      {/* Subtle Persian arch outline glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-parsi-gold/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Left Column: Editorial Introduction */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo/80 border border-parsi-gold/40 text-parsi-gold-light text-xs uppercase tracking-widest font-semibold"
          >
            <Flame className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Oral History & Cultural Preservation</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-parsi-ivory leading-[1.08]">
              The Last Words
            </h1>
            <p className="text-xl sm:text-2xl font-serif italic text-parsi-gold-light tracking-wide">
              Generations Exchange
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-parsi-ivory/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            A bridge connecting youth with community elders to preserve the living voice, sacred prayers, ancestral voyages, and intimate memories of the Parsi and Zoroastrian legacy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <Link
              href="/journey"
              className="px-6 py-3.5 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-parsi-orange/30 flex items-center gap-2 group"
            >
              <span>Explore Our Story</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/traditions"
              className="px-6 py-3.5 rounded-full bg-parsi-indigo/60 hover:bg-parsi-indigo text-parsi-gold hover:text-white border border-parsi-gold/30 font-semibold text-sm uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Traditions</span>
            </Link>
          </motion.div>

          {/* Core Creed Micro-Display */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pt-6 border-t border-parsi-indigo-light/50 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-parsi-ivory/70"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold" />
              <strong className="text-parsi-gold">Humata:</strong> Good Thoughts
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold" />
              <strong className="text-parsi-gold">Hukhta:</strong> Good Words
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold" />
              <strong className="text-parsi-gold">Huvarshta:</strong> Good Deeds
            </span>
          </motion.div>
        </div>

        {/* Right Column: Video Integration Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl overflow-hidden border-2 border-parsi-gold/30 shadow-2xl bg-parsi-indigo/60 backdrop-blur-sm group">
            {/* Visual poster representing the historic journey */}
            <div className="relative h-72 sm:h-80 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80"
                alt="The Persian Migration and Sacred Fire"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-parsi-indigo-deep via-transparent to-black/30" />

              {/* Play Button Trigger */}
              <button
                onClick={() => setVideoModalOpen(true)}
                aria-label="Watch Introduction to the Persian Migration"
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-parsi-orange/90 text-white flex items-center justify-center shadow-xl backdrop-blur-sm border-2 border-parsi-gold transition-all duration-300 hover:scale-110 hover:bg-parsi-orange cursor-pointer"
              >
                <Play className="w-7 h-7 fill-white translate-x-0.5" />
              </button>

              <div className="absolute top-4 right-4 bg-parsi-indigo-deep/90 text-parsi-gold text-[11px] font-semibold px-2.5 py-1 rounded-full border border-parsi-gold/30">
                Future Animated Video
              </div>
            </div>

            {/* Editorial Caption Box below poster */}
            <div className="p-5 bg-parsi-indigo/90 border-t border-parsi-gold/20 space-y-2">
              <div className="flex items-center justify-between text-xs text-parsi-gold">
                <span className="font-semibold uppercase tracking-wider">Documentary Chapter 01</span>
                <span>Production Slot</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-parsi-ivory">
                The Voyage from Khorasan to Sanjan
              </h3>
              <p className="text-xs text-parsi-ivory/70 leading-relaxed">
                An animated storytelling video illustrating the historic Persian migration, arrival in Gujarat, and the legendary pact with King Jadi Rana.
              </p>
              <div className="pt-2 text-[11px] text-parsi-gold-light/90 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-parsi-orange shrink-0" />
                <span>Slot prepared for student-produced video asset integration.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Video Placeholder Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-parsi-indigo-deep border border-parsi-gold/40 rounded-2xl p-6 sm:p-8 text-parsi-ivory shadow-2xl">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-parsi-ivory/70 hover:text-white rounded-full bg-parsi-indigo/50 hover:bg-parsi-indigo transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-parsi-orange/20 border border-parsi-orange flex items-center justify-center text-parsi-orange">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-parsi-gold">
                Animated Documentary Video Integration
              </h3>
              <p className="text-sm text-parsi-ivory/80 leading-relaxed">
                This dedicated placeholder is prepared for the student&apos;s upcoming animated video depicting the voyage from ancient Persia to Gujarat. 
              </p>
              <div className="p-4 rounded-xl bg-parsi-indigo/60 border border-parsi-gold/20 space-y-2 text-xs">
                <p className="font-semibold text-parsi-gold">How to integrate the final video:</p>
                <ol className="list-decimal list-inside space-y-1 text-parsi-ivory/70">
                  <li>Place the finalized video file in <code className="text-parsi-orange">public/videos/parsi-migration.mp4</code> or host on YouTube / Vimeo.</li>
                  <li>Update the video source in <code className="text-parsi-orange">components/home/HeroSection.tsx</code>.</li>
                  <li>The responsive player architecture is already structured and ready!</li>
                </ol>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setVideoModalOpen(false)}
                  className="px-5 py-2 rounded-full bg-parsi-gold text-parsi-indigo font-semibold text-xs uppercase tracking-wider hover:bg-parsi-gold-light"
                >
                  Understood
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

