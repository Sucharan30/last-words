'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/lib/services/contentService';
import { sampleStories } from '@/lib/data/storiesData';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { getDailyPuzzle } from '@/lib/data/puzzlesData';
import { Submission, Story, Tradition } from '@/types';
import { BookOpen, Inbox, Sparkles, Gamepad2, ArrowRight, ShieldCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const subs = await contentService.getAdminSubmissions();
        setSubmissions(subs);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const approvedCount = submissions.filter((s) => s.status === 'approved').length;
  const todayPuzzle = getDailyPuzzle();

  return (
    <AdminLayout
      title="Curator Overview"
      subtitle="Welcome, Theia. Monitor submissions, manage oral history stories, and inspect the daily game."
    >
      <div className="space-y-8">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Pending Submissions */}
          <Link
            href="/admin/submissions"
            className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-gold/50 shadow-sm hover:shadow-warm transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-parsi-orange">
                Pending Submissions
              </span>
              <div className="w-8 h-8 rounded-lg bg-parsi-orange/20 text-parsi-orange flex items-center justify-center">
                <Inbox className="w-4 h-4" />
              </div>
            </div>
            <div className="font-serif text-3xl font-bold text-parsi-indigo">
              {pendingCount}
            </div>
            <p className="text-xs text-parsi-indigo/60 flex items-center gap-1 group-hover:text-parsi-orange transition-colors">
              <span>Requires curator review</span>
              <ArrowRight className="w-3 h-3" />
            </p>
          </Link>

          {/* Published Stories */}
          <Link
            href="/admin/stories"
            className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm hover:shadow-warm transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/70">
                Published Stories
              </span>
              <div className="w-8 h-8 rounded-lg bg-parsi-indigo/10 text-parsi-indigo flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <div className="font-serif text-3xl font-bold text-parsi-indigo">
              {sampleStories.length}
            </div>
            <p className="text-xs text-parsi-indigo/60 flex items-center gap-1 group-hover:text-parsi-orange transition-colors">
              <span>View oral memoirs</span>
              <ArrowRight className="w-3 h-3" />
            </p>
          </Link>

          {/* Traditions Archive */}
          <Link
            href="/admin/traditions"
            className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm hover:shadow-warm transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/70">
                Traditions
              </span>
              <div className="w-8 h-8 rounded-lg bg-parsi-gold/20 text-parsi-gold-dark flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div className="font-serif text-3xl font-bold text-parsi-indigo">
              {sampleTraditions.length}
            </div>
            <p className="text-xs text-parsi-indigo/60 flex items-center gap-1 group-hover:text-parsi-orange transition-colors">
              <span>Cultural ceremonies</span>
              <ArrowRight className="w-3 h-3" />
            </p>
          </Link>

          {/* Daily Puzzle */}
          <Link
            href="/admin/puzzles"
            className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm hover:shadow-warm transition-all space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/70">
                Today&apos;s Puzzle
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Gamepad2 className="w-4 h-4" />
              </div>
            </div>
            <div className="font-mono text-2xl font-bold text-parsi-indigo">
              {todayPuzzle.starting_word} → FIRE
            </div>
            <p className="text-xs text-parsi-indigo/60 flex items-center gap-1 group-hover:text-parsi-orange transition-colors">
              <span>Manage puzzle schedule</span>
              <ArrowRight className="w-3 h-3" />
            </p>
          </Link>

        </div>

        {/* Pending Submissions Immediate Review Section */}
        <div className="p-6 sm:p-8 rounded-3xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold text-parsi-indigo flex items-center gap-2">
                <Clock className="w-5 h-5 text-parsi-orange" />
                <span>Recent Submissions Pending Review</span>
              </h2>
              <p className="text-xs text-parsi-indigo/70">
                Community submissions are held in this queue until approved by an administrator.
              </p>
            </div>
            <Link
              href="/admin/submissions"
              className="text-xs uppercase tracking-wider font-semibold text-parsi-orange hover:text-parsi-orange-hover"
            >
              View Full Queue ({submissions.length})
            </Link>
          </div>

          <div className="space-y-3">
            {submissions.slice(0, 3).map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-xl bg-parsi-beige/40 border border-parsi-beige-dark/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-base font-bold text-parsi-indigo">
                      {sub.title}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${
                        sub.status === 'pending'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : sub.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-red-100 text-red-800 border border-red-300'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-xs text-parsi-indigo/70 font-sans">
                    Submitted by <strong>{sub.contributor_name}</strong> • Category: {sub.category || 'General'}
                  </p>
                  <p className="text-xs text-parsi-indigo/80 line-clamp-1 italic font-serif">
                    &ldquo;{sub.story_content}&rdquo;
                  </p>
                </div>

                <Link
                  href="/admin/submissions"
                  className="px-4 py-2 rounded-lg bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs uppercase tracking-wider font-semibold shrink-0 text-center"
                >
                  Review
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/admin/stories"
            className="p-5 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold transition-all space-y-2 group"
          >
            <h4 className="font-serif text-base font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors">
              Add New Story
            </h4>
            <p className="text-xs text-parsi-indigo/70">
              Publish an elder oral memoir directly to the public archive.
            </p>
          </Link>

          <Link
            href="/admin/puzzles"
            className="p-5 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold transition-all space-y-2 group"
          >
            <h4 className="font-serif text-base font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors">
              Schedule Daily Puzzles
            </h4>
            <p className="text-xs text-parsi-indigo/70">
              Add new starting 4-letter words leading to FIRE.
            </p>
          </Link>

          <Link
            href="/admin/traditions"
            className="p-5 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold transition-all space-y-2 group"
          >
            <h4 className="font-serif text-base font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors">
              Update Traditions
            </h4>
            <p className="text-xs text-parsi-indigo/70">
              Edit ceremony descriptions, key ritual elements, and media.
            </p>
          </Link>
        </div>

      </div>
    </AdminLayout>
  );
}

