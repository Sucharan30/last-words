'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Shield,
  BookOpen,
  Inbox,
  Sparkles,
  Gamepad2,
  LayoutDashboard,
  ExternalLink,
  LogOut,
  GraduationCap,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { LoadingState } from '@/components/ui/StateDisplay';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const adminNav = [
  { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Submissions', href: '/admin/submissions', icon: Inbox },
  { label: 'Community Stories', href: '/admin/stories', icon: BookOpen },
  { label: 'Traditions', href: '/admin/traditions', icon: Sparkles },
  { label: 'Beliefs and Topics', href: '/admin/topics', icon: GraduationCap },
  { label: 'Word Puzzles', href: '/admin/puzzles', icon: Gamepad2 },
];

export default function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authorised, setAuthorised] = useState(false);
  const [adminDisplayName, setAdminDisplayName] = useState('Theia Ginwalla');

  useEffect(() => {
    let active = true;
    async function verify() {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' });
        if (!res.ok) {
          if (active) {
            router.replace('/admin/login');
          }
          return;
        }
        const data = await res.json();
        if (active && data.authenticated) {
          setAuthorised(true);
          if (data.admin?.display_name) {
            setAdminDisplayName(data.admin.display_name);
          }
        } else if (active) {
          router.replace('/admin/login');
        }
      } catch {
        if (active) router.replace('/admin/login');
      } finally {
        if (active) setCheckingAuth(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace('/admin/login');
  };

  if (checkingAuth) {
    return (
      <div className="min-h-[75vh] bg-heritage-beige flex items-center justify-center p-6">
        <LoadingState message="Verifying administrator credentials..." />
      </div>
    );
  }

  if (!authorised) {
    return null;
  }

  return (
    <div className="min-h-screen bg-heritage-beige flex flex-col">
      {/* Admin Top Header */}
      <div className="bg-heritage-charcoal text-heritage-beige border-b border-heritage-gold/40 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-heritage-red flex items-center justify-center text-heritage-gold border border-heritage-gold/40">
            <Shield className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-serif text-lg font-medium text-heritage-gold">
              Site Admin: {adminDisplayName}
            </span>
            <span className="text-xs text-heritage-beige/70 block sm:inline sm:ml-2 font-sans">
              The Last Words Archive CMS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link
            href="/"
            className="text-heritage-beige/80 hover:text-heritage-gold flex items-center gap-1 transition-colors"
          >
            <span>Public Archive</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-3 py-1.5 rounded-lg bg-heritage-overlay hover:bg-heritage-red text-heritage-beige font-display uppercase tracking-wider flex items-center gap-1.5 border border-heritage-gold/30 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3 space-y-4">
          <nav
            aria-label="Admin Navigation"
            className="p-4 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40 shadow-sm space-y-1"
          >
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red block px-3 py-1">
              Archive Management
            </span>
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-heritage-charcoal text-heritage-gold font-semibold'
                      : 'text-heritage-charcoal/85 hover:bg-heritage-beige hover:text-heritage-red'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/35 text-xs text-heritage-charcoal/80 space-y-1.5 font-sans">
            <strong className="block text-heritage-charcoal font-display uppercase tracking-wider">
              Role-Based Access Control
            </strong>
            <p className="leading-relaxed">
              Protected by Supabase Authentication, PostgreSQL Row Level Security, and server-side administrator verification.
            </p>
          </div>
        </aside>

        {/* Main Content Pane */}
        <div className="lg:col-span-9 space-y-6">
          <div className="border-b border-heritage-beige-dark pb-4">
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-charcoal">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-heritage-charcoal/75 mt-1 font-sans">{subtitle}</p>
            )}
          </div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
