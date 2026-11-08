'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, BookOpen, Inbox, Sparkles, Gamepad2, LayoutDashboard, ExternalLink } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/client';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const adminNav = [
  { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Submissions', href: '/admin/submissions', icon: Inbox },
  { label: 'Manage Stories', href: '/admin/stories', icon: BookOpen },
  { label: 'Traditions', href: '/admin/traditions', icon: Sparkles },
  { label: 'Daily Puzzles', href: '/admin/puzzles', icon: Gamepad2 },
];

export default function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const pathname = usePathname();
  const hasSupabase = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-parsi-beige/30 flex flex-col">
      {/* Admin Top Header */}
      <div className="bg-parsi-indigo-deep text-parsi-ivory border-b border-parsi-gold/30 px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-parsi-orange flex items-center justify-center text-white">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-base font-bold text-parsi-gold">Curator Portal</span>
            <span className="text-[11px] text-parsi-ivory/60 block sm:inline sm:ml-2">
              The Last Words – Generations Exchange
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-parsi-indigo border border-parsi-gold/30 text-parsi-gold-light">
            {hasSupabase ? '🟢 Connected to Supabase' : '🟡 Local Demo Admin Mode'}
          </span>
          <Link
            href="/"
            className="text-parsi-ivory/70 hover:text-white flex items-center gap-1 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-parsi-orange block px-3 py-1">
              Curator Navigation
            </span>
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-parsi-indigo text-parsi-gold font-semibold shadow-sm'
                      : 'text-parsi-indigo/80 hover:bg-parsi-beige/50 hover:text-parsi-orange'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-parsi-indigo/5 border border-parsi-gold/30 text-xs text-parsi-indigo/70 space-y-2">
            <strong className="block text-parsi-indigo font-serif text-sm">Role-Based Security:</strong>
            <p>
              When Supabase is connected, only authenticated users with administrative privileges can alter records via Row Level Security (RLS).
            </p>
          </div>
        </div>

        {/* Main Content Pane */}
        <div className="lg:col-span-9 space-y-6">
          <div className="border-b border-parsi-beige pb-4">
            <h1 className="font-serif text-3xl font-bold text-parsi-indigo">{title}</h1>
            {subtitle && <p className="text-sm text-parsi-indigo/70 mt-1">{subtitle}</p>}
          </div>

          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}

