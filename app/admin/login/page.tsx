'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Flame, Lock, Mail, ArrowRight, AlertCircle, Info } from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const hasSupabase = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    if (hasSupabase) {
      const supabase = createClient();
      if (supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setErrorMsg(error.message);
          setLoading(false);
          return;
        }

        router.push('/admin/dashboard');
        return;
      }
    }

    // Demo / Local development bypass
    if (email === 'admin@parsiwords.org' || email === 'theia@parsiwords.org' || !hasSupabase) {
      router.push('/admin/dashboard');
    } else {
      setErrorMsg('Invalid login credentials.');
      setLoading(false);
    }
  };

  const handleDemoAccess = () => {
    router.push('/admin/dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-parsi-beige/40">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-parsi-ivory border-2 border-parsi-gold/40 shadow-warm-lg space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-parsi-indigo text-parsi-gold mx-auto flex items-center justify-center shadow-sm border border-parsi-gold/30">
            <Shield className="w-6 h-6 text-parsi-gold" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-parsi-indigo">
            Curator Access Portal
          </h1>
          <p className="text-xs text-parsi-indigo/70 font-sans">
            The Last Words – Generations Exchange
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
              Curator Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="curator@parsiwords.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
              />
              <Mail className="w-4 h-4 text-parsi-indigo/50 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
              />
              <Lock className="w-4 h-4 text-parsi-indigo/50 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light font-semibold text-xs uppercase tracking-wider transition-all shadow-sm"
          >
            {loading ? 'Authenticating...' : 'Sign In as Administrator'}
          </button>
        </form>

        {/* Demo Fast Track Button */}
        <div className="pt-4 border-t border-parsi-beige text-center space-y-3">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs text-left space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-amber-800">
              <Info className="w-4 h-4 shrink-0" />
              <span>Mentorship & Demonstration Notice:</span>
            </div>
            <p className="leading-relaxed">
              For testing before Supabase credentials are configured, click below to access the administrative dashboard immediately in demo mode.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDemoAccess}
            className="w-full py-2.5 rounded-xl bg-parsi-beige text-parsi-indigo hover:bg-parsi-beige-dark font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Enter Demo Admin Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}

