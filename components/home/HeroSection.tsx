'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Compass, Info, X } from 'lucide-react';
import FlameLogo from '@/components/ui/FlameLogo';

export default function HeroSection() {
  const [videoInfoOpen, setVideoInfoOpen] = useState(false);

  return (
    <section
      aria-label="Hero Introduction"
      className="relative w-full min-h-[calc(100vh-88px)] flex items-center justify-center overflow-hidden bg-heritage-charcoal text-heritage-beige"
    >
      {/* Full-viewport background canvas designed for 100% object-cover migration video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Subtle parchment-and-amber atmospheric backdrop until /videos/parsi-migration.mp4 is supplied */}
        <div
          className="w-full h-full object-cover"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(232, 115, 26, 0.24) 0%, rgba(166, 43, 31, 0.22) 32%, rgba(42, 42, 42, 0.94) 72%, #1E1E1E 100%)',
          }}
        />
        {/* Decorative cartographic latitude/longitude arc lines */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="720" cy="450" r="320" fill="none" stroke="#C9A227" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="720" cy="450" r="480" fill="none" stroke="#E8731A" strokeWidth="0.75" strokeDasharray="4 10" />
          <path d="M 180 620 Q 540 360 1240 520" fill="none" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="8 6" />
        </svg>
        {/* When the final migration video is placed at public/videos/parsi-migration.mp4, replace this backdrop with:
            <video autoPlay muted loop playsInline poster="/images/hero-poster.jpg" className="w-full h-full object-cover">
              <source src="/videos/parsi-migration.mp4" type="video/mp4" />
            </video> */}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-16 h-16 rounded-full bg-heritage-overlay border border-heritage-gold/50 flex items-center justify-center shadow-gold-glow">
            <FlameLogo size={42} title="The Last Words Flame Emblem" />
          </div>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-heritage-overlay border border-heritage-gold/40 text-heritage-gold font-display text-xs uppercase tracking-widest">
            Digital Cultural Heritage Archive
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-3"
        >
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-heritage-beige leading-[1.06]">
            The Last Words
          </h1>
          <p className="font-display text-lg sm:text-2xl uppercase tracking-[0.2em] text-heritage-gold">
            Generations Exchange
          </p>
          <p className="font-display text-xs sm:text-sm uppercase tracking-widest text-heritage-orange pt-1">
            Created by Theia Ginwalla
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg text-heritage-beige/90 max-w-2xl mx-auto leading-relaxed font-sans"
        >
          Preserving Parsi and Zoroastrian beliefs, historical journeys, living traditions, and family memories passed across generations.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <Link
            href="/journey"
            className="px-7 py-3.5 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-sm uppercase tracking-wider transition-colors shadow-warm flex items-center gap-2 group"
          >
            <span>Explore Our Story</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>

          <Link
            href="/zoroastrianism"
            className="px-7 py-3.5 rounded-full bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-gold border border-heritage-gold/45 font-display text-sm uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Explore Beliefs</span>
          </Link>

          <button
            type="button"
            onClick={() => setVideoInfoOpen(true)}
            className="px-5 py-3.5 rounded-full bg-heritage-charcoal/80 hover:bg-heritage-overlay text-heritage-beige border border-heritage-beige/30 font-display text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5 text-heritage-orange fill-current" aria-hidden="true" />
            <span>Migration Film Slot</span>
          </button>
        </motion.div>

        {/* Threefold Path */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="pt-8 border-t border-heritage-beige/15 flex flex-wrap items-center justify-center gap-6 text-xs text-heritage-beige/80"
        >
          <span>
            <strong className="text-heritage-gold font-display uppercase tracking-wider">Humata:</strong> Good Thoughts
          </span>
          <span>
            <strong className="text-heritage-gold font-display uppercase tracking-wider">Hukhta:</strong> Good Words
          </span>
          <span>
            <strong className="text-heritage-gold font-display uppercase tracking-wider">Huvarshta:</strong> Good Deeds
          </span>
        </motion.div>
      </div>

      {/* Media Placeholder Specification Modal */}
      {videoInfoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="migration-video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/90 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-xl bg-heritage-beige text-heritage-charcoal border-2 border-heritage-gold rounded-2xl p-6 sm:p-8 shadow-warm-lg space-y-4 text-left">
            <button
              type="button"
              onClick={() => setVideoInfoOpen(false)}
              aria-label="Close media details"
              className="absolute top-4 right-4 p-2 rounded-full text-heritage-charcoal hover:bg-heritage-beige-dark transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-heritage-red font-display text-xs uppercase tracking-widest">
              <Info className="w-4 h-4" aria-hidden="true" />
              <span>Hero Media Placeholder</span>
            </div>

            <h2 id="migration-video-modal-title" className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
              Animated Persian Migration Video Slot
            </h2>

            <p className="text-sm text-heritage-charcoal/85 leading-relaxed font-sans">
              This full-screen hero canvas is engineered for the student&apos;s upcoming animated migration film, using full-bleed <code className="px-1.5 py-0.5 rounded bg-heritage-beige-dark text-xs">object-cover</code> framing without letterboxing.
            </p>

            <div className="p-4 rounded-xl bg-heritage-beige-dark/60 border border-heritage-gold/40 text-xs space-y-1.5 font-sans">
              <p className="font-semibold text-heritage-charcoal">Asset Specification Required:</p>
              <ul className="list-disc list-inside space-y-1 text-heritage-charcoal/85">
                <li>File path: <code>public/videos/parsi-migration.mp4</code></li>
                <li>Poster still image: <code>public/images/hero-poster.jpg</code></li>
                <li>Recommended resolution: 1920 x 1080 px (16:9), MP4 (H.264)</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setVideoInfoOpen(false)}
                className="px-5 py-2.5 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
