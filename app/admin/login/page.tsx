'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const supabase = createClient();
      if (!supabase) {
        setErrorMsg('Authentication service is not configured.');
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      // Verify user has an admin role in public.admin_users
      const sessionRes = await fetch('/api/admin/session', { cache: 'no-store' });
      if (!sessionRes.ok) {
        await supabase.auth.signOut();
        setErrorMsg('This account is not authorised as a site administrator.');
        return;
      }

      router.push('/admin/dashboard');
      router.refresh();
    } catch {
      setErrorMsg('Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center p-4 bg-heritage-beige">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-heritage-beige-dark/55 border-2 border-heritage-gold/50 shadow-warm-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-heritage-charcoal text-heritage-gold mx-auto flex items-center justify-center border border-heritage-gold/45">
            <Shield className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-medium text-heritage-charcoal">
            Administrator Sign In
          </h1>
          <p className="font-display text-xs uppercase tracking-widest text-heritage-red">
            Site Admin: Theia Ginwalla
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-heritage-red/10 border border-heritage-red text-heritage-red text-xs flex items-center gap-2 font-medium"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
              Administrator Email
            </label>
            <div className="relative">
              <input
                id="admin-email"
                type="email"
                required
                placeholder="Enter your admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm text-heritage-charcoal"
              />
              <Mail className="w-4 h-4 text-heritage-charcoal/55 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type="password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm text-heritage-charcoal"
              />
              <Lock className="w-4 h-4 text-heritage-charcoal/55 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In to Admin Portal'}
          </button>
        </form>

        <div className="pt-4 border-t border-heritage-gold/30 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-heritage-charcoal/80 hover:text-heritage-red"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
