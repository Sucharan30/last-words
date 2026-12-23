import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import FlameLogo from '@/components/ui/FlameLogo';

export default function Footer() {
  return (
    <footer className="bg-heritage-charcoal text-heritage-beige border-t-4 border-heritage-gold">
      {/* Three Pillars Banner */}
      <div className="border-b border-heritage-overlay py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 rounded-lg bg-heritage-overlay/80 border border-heritage-gold/25">
            <span className="block font-serif text-xl text-heritage-gold font-medium">Humata</span>
            <span className="font-display text-xs uppercase tracking-widest text-heritage-orange">
              Good Thoughts
            </span>
            <p className="mt-1 text-xs text-heritage-beige/80">
              Cultivating clarity, wisdom, and benevolence in the mind.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-heritage-overlay/80 border border-heritage-gold/25">
            <span className="block font-serif text-xl text-heritage-gold font-medium">Hukhta</span>
            <span className="font-display text-xs uppercase tracking-widest text-heritage-orange">
              Good Words
            </span>
            <p className="mt-1 text-xs text-heritage-beige/80">
              Speaking truth, kindness, and compassion across generations.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-heritage-overlay/80 border border-heritage-gold/25">
            <span className="block font-serif text-xl text-heritage-gold font-medium">Huvarshta</span>
            <span className="font-display text-xs uppercase tracking-widest text-heritage-orange">
              Good Deeds
            </span>
            <p className="mt-1 text-xs text-heritage-beige/80">
              Practising active righteousness, charity, and stewardship of nature.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-heritage-overlay border border-heritage-gold/40 flex items-center justify-center">
                <FlameLogo size={26} title="The Last Words Emblem" />
              </div>
              <div>
                <span className="block font-serif text-xl font-medium tracking-tight text-heritage-gold">
                  The Last Words
                </span>
                <span className="block font-display text-xs uppercase tracking-widest text-heritage-orange">
                  Generations Exchange
                </span>
              </div>
            </div>
            <p className="text-sm text-heritage-beige/85 leading-relaxed pr-4">
              A digital storytelling and cultural preservation archive dedicated to documenting Zoroastrian beliefs, historical journeys, traditions, and community memories across generations.
            </p>
            <div className="pt-2 text-xs text-heritage-gold flex items-center gap-2">
              <Compass className="w-4 h-4 text-heritage-orange shrink-0" aria-hidden="true" />
              <span>Created by Theia Ginwalla | Site Admin: Theia Ginwalla</span>
            </div>
          </div>

          {/* Heritage & Exploration */}
          <div>
            <h4 className="font-display text-xs uppercase tracking-widest text-heritage-gold mb-4">
              Cultural Archive
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/zoroastrianism" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Zoroastrianism
                </Link>
              </li>
              <li>
                <Link href="/journey" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  The Parsi Journey
                </Link>
              </li>
              <li>
                <Link href="/traditions" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Customs &amp; Traditions
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Community Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Participate */}
          <div>
            <h4 className="font-display text-xs uppercase tracking-widest text-heritage-gold mb-4">
              Participate
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/game" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Word Ladder Game
                </Link>
              </li>
              <li>
                <Link href="/share-story" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Share Your Story
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  About the Project
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-heritage-beige/80 hover:text-heritage-gold transition-colors">
                  Admin Archive Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Ethics & Privacy */}
          <div>
            <h4 className="font-display text-xs uppercase tracking-widest text-heritage-gold mb-4">
              Privacy &amp; Ethics
            </h4>
            <p className="text-xs text-heritage-beige/80 leading-relaxed">
              Every community story is reviewed by the site administrator and published only with explicit informed consent. Contact details remain private.
            </p>
            <div className="mt-4 pt-3 border-t border-heritage-overlay flex flex-wrap gap-2">
              <Link
                href="/privacy"
                className="inline-block text-xs text-heritage-gold hover:text-heritage-beige underline underline-offset-4"
              >
                Privacy &amp; Consent Notice
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-12 pt-8 border-t border-heritage-overlay flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-heritage-beige/70">
          <p>
            &copy; {new Date().getFullYear()} The Last Words: Generations Exchange. Created by Theia Ginwalla.
          </p>
          <p>Site Admin: Theia Ginwalla</p>
        </div>
      </div>
    </footer>
  );
}
