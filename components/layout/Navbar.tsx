'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Shield, Share2 } from 'lucide-react';
import FlameLogo from '@/components/ui/FlameLogo';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Zoroastrianism', href: '/zoroastrianism' },
  { label: 'The Parsi Journey', href: '/journey' },
  { label: 'Traditions', href: '/traditions' },
  { label: 'Stories', href: '/stories' },
  { label: 'Word Game', href: '/game' },
  { label: 'Share Your Story', href: '/share-story' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top cultural archive bar (no technical status exposure) */}
      <div className="w-full bg-heritage-charcoal text-heritage-beige text-xs py-1.5 px-4 sm:px-8 border-b border-heritage-gold/30 flex flex-wrap items-center justify-between gap-2 z-50">
        <div className="flex items-center gap-2">
          <span className="font-display tracking-widest uppercase text-[11px] text-heritage-gold">
            Generations Exchange | Parsi and Zoroastrian Cultural Archive
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Link
            href="/admin/login"
            className="text-heritage-gold hover:text-heritage-beige transition-colors flex items-center gap-1.5 font-medium"
          >
            <Shield className="w-3 h-3" aria-hidden="true" />
            <span>Site Admin: Theia Ginwalla</span>
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-warm border-b border-heritage-beige-dark py-3'
            : 'bg-heritage-beige/95 border-b border-heritage-beige-dark py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-full bg-heritage-charcoal flex items-center justify-center border border-heritage-gold/50 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <FlameLogo size={30} title="The Last Words Flame Emblem" />
            </div>
            <div>
              <span className="block font-serif text-xl sm:text-2xl font-medium tracking-tight text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                The Last Words
              </span>
              <span className="block font-display text-[11px] tracking-widest uppercase text-heritage-red -mt-1">
                Generations Exchange
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors relative whitespace-nowrap ${
                    isActive
                      ? 'text-heritage-red font-semibold'
                      : 'text-heritage-charcoal/85 hover:text-heritage-red hover:bg-heritage-beige-dark/60'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-heritage-orange rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Primary CTA: Share Your Story / Share on smaller screens */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              href="/share-story"
              className="px-4 py-2 text-xs uppercase tracking-wider font-display rounded-full bg-heritage-red text-heritage-beige hover:bg-heritage-red-dark transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Share Your Story</span>
              <span className="md:hidden">Share</span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="xl:hidden flex items-center gap-2">
            <Link
              href="/share-story"
              className="sm:hidden px-3 py-1.5 text-xs uppercase tracking-wider font-display rounded-full bg-heritage-red text-heritage-beige hover:bg-heritage-red-dark transition-colors"
            >
              Share
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-md text-heritage-charcoal hover:text-heritage-red hover:bg-heritage-beige-dark/60"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-heritage-beige border-b border-heritage-beige-dark px-4 pt-3 pb-6 shadow-warm-lg">
            <div className="flex flex-col space-y-1 max-w-7xl mx-auto">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2.5 text-base rounded-md font-medium flex items-center justify-between ${
                      isActive
                        ? 'bg-heritage-charcoal text-heritage-gold font-serif'
                        : 'text-heritage-charcoal hover:bg-heritage-beige-dark hover:text-heritage-red'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-heritage-gold" />}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-heritage-beige-dark flex flex-col gap-2">
                <Link
                  href="/share-story"
                  className="w-full py-2.5 text-center text-sm uppercase tracking-wider font-display rounded-lg bg-heritage-red text-heritage-beige hover:bg-heritage-red-dark"
                >
                  Share Your Story
                </Link>
                <Link
                  href="/admin/login"
                  className="w-full py-2 text-center text-xs text-heritage-charcoal/80 hover:text-heritage-red font-medium"
                >
                  Site Admin: Theia Ginwalla
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
