import React from 'react';
import Link from 'next/link';
import { Flame, Heart, Compass, Shield, Mail, Globe, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-parsi-indigo-deep text-parsi-ivory border-t-4 border-parsi-gold">
      {/* Three Pillars Banner */}
      <div className="border-b border-parsi-indigo-light py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 rounded-lg bg-parsi-indigo/40 border border-parsi-gold/20">
            <span className="block font-serif text-lg text-parsi-gold font-bold">Humata</span>
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">Good Thoughts</span>
            <p className="mt-1 text-xs text-parsi-ivory/70">Cultivating clarity, wisdom, and benevolence in the mind.</p>
          </div>
          <div className="p-4 rounded-lg bg-parsi-indigo/40 border border-parsi-gold/20">
            <span className="block font-serif text-lg text-parsi-gold font-bold">Hukhta</span>
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">Good Words</span>
            <p className="mt-1 text-xs text-parsi-ivory/70">Speaking truth, kindness, and healing across generations.</p>
          </div>
          <div className="p-4 rounded-lg bg-parsi-indigo/40 border border-parsi-gold/20">
            <span className="block font-serif text-lg text-parsi-gold font-bold">Huvarshta</span>
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">Good Deeds</span>
            <p className="mt-1 text-xs text-parsi-ivory/70">Active righteousness, selfless charity, and stewardship of nature.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-parsi-orange flex items-center justify-center text-white">
                <Flame className="w-5 h-5 text-parsi-ivory" />
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-tight text-parsi-gold">
                  The Last Words
                </span>
                <span className="block text-xs uppercase tracking-widest text-parsi-orange-light font-semibold">
                  Generations Exchange
                </span>
              </div>
            </div>
            <p className="text-sm text-parsi-ivory/80 leading-relaxed pr-4">
              A digital storytelling and cultural preservation archive dedicated to recording the lived experiences, sacred rituals, oral traditions, and memories of the Parsi and Zoroastrian community.
            </p>
            <div className="pt-2 text-xs text-parsi-gold/80 flex items-center gap-2">
              <Compass className="w-4 h-4 text-parsi-orange" />
              <span>Conceived by Theia Ginwalla • Guided by Charan G</span>
            </div>
          </div>

          {/* Heritage & Exploration */}
          <div>
            <h4 className="font-serif text-base font-semibold text-parsi-gold mb-4 uppercase tracking-wider text-xs">
              Cultural Archive
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/zoroastrianism" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Zoroastrianism</span>
                </Link>
              </li>
              <li>
                <Link href="/journey" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>The Parsi Journey</span>
                </Link>
              </li>
              <li>
                <Link href="/traditions" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Traditions Archive</span>
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Community Stories</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Interactive & Community */}
          <div>
            <h4 className="font-serif text-base font-semibold text-parsi-gold mb-4 uppercase tracking-wider text-xs">
              Participate
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/game" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Daily Word Game</span>
                </Link>
              </li>
              <li>
                <Link href="/share-story" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Share Your Story</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>About the Project</span>
                </Link>
              </li>
              <li>
                <Link href="/admin/dashboard" className="text-parsi-ivory/70 hover:text-parsi-gold transition-colors flex items-center gap-1">
                  <span>Curator Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Ethical & Preservation Notice */}
          <div>
            <h4 className="font-serif text-base font-semibold text-parsi-gold mb-4 uppercase tracking-wider text-xs">
              Ethics & Respect
            </h4>
            <p className="text-xs text-parsi-ivory/70 leading-relaxed">
              All community stories are published with explicit informed consent. Respecting family memories and historical dignity is at the heart of our mission.
            </p>
            <div className="mt-4 pt-3 border-t border-parsi-indigo-light">
              <span className="inline-block text-[11px] text-parsi-gold-light bg-parsi-indigo/80 px-2.5 py-1 rounded border border-parsi-gold/30">
                Independent Cultural Initiative
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-12 pt-8 border-t border-parsi-indigo-light/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-parsi-ivory/60">
          <p>© {new Date().getFullYear()} The Last Words – Generations Exchange. Preserving Parsi Cultural Heritage.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-parsi-ivory/80">
              Made with <Heart className="w-3.5 h-3.5 text-parsi-orange fill-current" /> for cultural continuity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

