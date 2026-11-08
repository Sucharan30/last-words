'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Flame, Shield, Sparkles, BookOpen } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/client';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Zoroastrianism', href: '/zoroastrianism' },
  { label: 'The Parsi Journey', href: '/journey' },
  { label: 'Traditions', href: '/traditions' },
  { label: 'Stories', href: '/stories' },
  { label: 'Word Game', href: '/game' },
  { label: 'Share Story', href: '/share-story' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasSupabase, setHasSupabase] = useState(false);

  useEffect(() => {
    setHasSupabase(isSupabaseConfigured());
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <>
      {/* Top micro-banner indicating cultural archive and active backend mode */}
      <header className="w-full bg-parsi-indigo-deep text-parsi-ivory text-xs py-1.5 px-4 sm:px-8 border-b border-parsi-gold/20 flex flex-wrap items-center justify-between gap-2 z-50">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-parsi-gold animate-pulse" />
          <span className="font-serif tracking-wider uppercase text-[11px] text-parsi-gold-light">
            Generations Exchange • Parsi & Zoroastrian Cultural Preservation
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-parsi-ivory/80">
            {hasSupabase ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Supabase Connected
              </span>
            ) : (
              <span className="text-parsi-gold-light flex items-center gap-1" title="Running with local cultural archive data">
                <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold" /> Local Archive Mode
              </span>
            )}
          </span>
          <Link
            href="/admin/dashboard"
            className="text-parsi-gold hover:text-white transition-colors flex items-center gap-1 font-medium"
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </Link>
        </div>
      </header>

      {/* Main Navigation Bar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-warm border-b border-parsi-beige-dark/50 py-3'
            : 'bg-parsi-ivory/95 border-b border-parsi-beige py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-parsi-indigo flex items-center justify-center text-parsi-gold border border-parsi-gold/40 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Flame className="w-5 h-5 text-parsi-gold transition-colors group-hover:text-parsi-orange" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-parsi-indigo group-hover:text-parsi-orange transition-colors">
                The Last Words
              </span>
              <span className="block text-[11px] tracking-widest uppercase font-sans text-parsi-orange font-semibold -mt-1">
                Generations Exchange
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 relative ${
                    isActive
                      ? 'text-parsi-indigo font-semibold'
                      : 'text-parsi-indigo/80 hover:text-parsi-orange hover:bg-parsi-beige/40'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-parsi-orange rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/share-story"
              className="px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full bg-parsi-orange text-parsi-ivory hover:bg-parsi-orange-hover transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contribute</span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-md text-parsi-indigo hover:text-parsi-orange hover:bg-parsi-beige/50 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-parsi-ivory border-b border-parsi-beige px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2.5 text-base rounded-md font-medium flex items-center justify-between ${
                      isActive
                        ? 'bg-parsi-indigo text-parsi-gold font-serif'
                        : 'text-parsi-indigo hover:bg-parsi-beige/60 hover:text-parsi-orange'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold" />}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-parsi-beige flex flex-col gap-2">
                <Link
                  href="/share-story"
                  className="w-full py-2.5 text-center text-sm uppercase tracking-wider font-semibold rounded-lg bg-parsi-orange text-parsi-ivory"
                >
                  Share Your Story
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="w-full py-2 text-center text-xs text-parsi-indigo/70 hover:text-parsi-indigo font-medium"
                >
                  Administrator Portal
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

