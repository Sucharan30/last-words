'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';
import { LoadingState, ErrorState } from '@/components/ui/StateDisplay';
import { BookOpen, Inbox, Sparkles, Gamepad2, ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { StorySubmission, Story, Tradition, EducationalTopic, GamePuzzle } from '@/types';

export default function AdminDashboardPage() {
  const [submissions, setSubmissions] = useState<StorySubmission[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [traditions, setTraditions] = useState<Tradition[]>([]);
  const [topics, setTopics] = useState<EducationalTopic[]>([]);
  const [puzzles, setPuzzles] = useState<GamePuzzle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const [subRes, stRes, trRes, topRes, puzRes] = await Promise.all([
        fetch('/api/admin/submissions', { cache: 'no-store' }),
        fetch('/api/admin/stories', { cache: 'no-store' }),
        fetch('/api/admin/traditions', { cache: 'no-store' }),
        fetch('/api/admin/topics', { cache: 'no-store' }),
        fetch('/api/admin/puzzles', { cache: 'no-store' }),
      ]);

      if (!subRes.ok) throw new Error('Unable to load dashboard metrics.');

      const [subData, stData, trData, topData, puzData] = await Promise.all([
        subRes.json(),
        stRes.json(),
        trRes.json(),
        topRes.json(),
        puzRes.json(),
      ]);

      setSubmissions(subData.submissions || []);
      setStories(stData.stories || []);
      setTraditions(trData.traditions || []);
      setTopics(topData.topics || []);
      setPuzzles(puzData.puzzles || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load admin overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const pendingSubmissions = submissions.filter((s) => s.status === 'pending');
  const publishedStories = stories.filter((s) => s.published && !s.archived);

  return (
    <AdminLayout
      title="Archive Overview"
      subtitle="Manage community submissions, oral histories, traditions, Zoroastrianism topics, and word puzzles."
    >
      {loading ? (
        <LoadingState message="Loading live archive metrics..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadOverview} />
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Link
              href="/admin/submissions"
              className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/50 hover:border-heritage-orange shadow-sm transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-wider text-heritage-red">
                  Pending Submissions
                </span>
                <Inbox className="w-5 h-5 text-heritage-red" aria-hidden="true" />
              </div>
              <div className="font-serif text-4xl font-medium text-heritage-charcoal">
                {pendingSubmissions.length}
              </div>
              <p className="text-xs text-heritage-charcoal/75 flex items-center gap-1 group-hover:text-heritage-red">
                <span>Review moderation queue</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
            </Link>

            <Link
              href="/admin/stories"
              className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/50 hover:border-heritage-orange shadow-sm transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
                  Published Stories
                </span>
                <BookOpen className="w-5 h-5 text-heritage-orange" aria-hidden="true" />
              </div>
              <div className="font-serif text-4xl font-medium text-heritage-charcoal">
                {publishedStories.length}
              </div>
              <p className="text-xs text-heritage-charcoal/75 flex items-center gap-1 group-hover:text-heritage-red">
                <span>{stories.length} total records</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
            </Link>

            <Link
              href="/admin/traditions"
              className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/50 hover:border-heritage-orange shadow-sm transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
                  Traditions
                </span>
                <Sparkles className="w-5 h-5 text-heritage-gold" aria-hidden="true" />
              </div>
              <div className="font-serif text-4xl font-medium text-heritage-charcoal">
                {traditions.length}
              </div>
              <p className="text-xs text-heritage-charcoal/75 flex items-center gap-1 group-hover:text-heritage-red">
                <span>Edit cultural guides</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
            </Link>

            <Link
              href="/admin/topics"
              className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/50 hover:border-heritage-orange shadow-sm transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
                  Beliefs and Topics
                </span>
                <GraduationCap className="w-5 h-5 text-heritage-red" aria-hidden="true" />
              </div>
              <div className="font-serif text-4xl font-medium text-heritage-charcoal">
                {topics.length}
              </div>
              <p className="text-xs text-heritage-charcoal/75 flex items-center gap-1 group-hover:text-heritage-red">
                <span>Manage educational pages</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
            </Link>

            <Link
              href="/admin/puzzles"
              className="p-6 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/50 hover:border-heritage-orange shadow-sm transition-all space-y-2 group sm:col-span-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
                  Word Ladder Puzzles
                </span>
                <Gamepad2 className="w-5 h-5 text-heritage-orange" aria-hidden="true" />
              </div>
              <div className="font-serif text-4xl font-medium text-heritage-charcoal">
                {puzzles.length} Verified Puzzles
              </div>
              <p className="text-xs text-heritage-charcoal/75 flex items-center gap-1 group-hover:text-heritage-red">
                <span>Add or toggle puzzles reaching FIRE</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
            </Link>
          </div>

          {/* Pending Queue Preview */}
          <div className="p-6 sm:p-8 rounded-3xl bg-heritage-beige-dark/45 border border-heritage-gold/45 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-medium text-heritage-charcoal flex items-center gap-2">
                <Clock className="w-5 h-5 text-heritage-red" aria-hidden="true" />
                <span>Submissions Awaiting Review</span>
              </h2>
              <Link
                href="/admin/submissions"
                className="font-display text-xs uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
              >
                Open Full Queue ({submissions.length})
              </Link>
            </div>

            {pendingSubmissions.length > 0 ? (
              <div className="space-y-3">
                {pendingSubmissions.slice(0, 4).map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 rounded-xl bg-heritage-beige border border-heritage-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-medium text-heritage-charcoal">
                        {sub.title}
                      </h3>
                      <p className="text-xs text-heritage-charcoal/75 font-sans">
                        By {sub.contributor_name} | {new Date(sub.created_at).toLocaleDateString('en-GB')}
                      </p>
                    </div>
                    <Link
                      href="/admin/submissions"
                      className="px-4 py-2 rounded-lg bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider text-center shrink-0"
                    >
                      Inspect
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-heritage-charcoal/75 font-sans">
                There are currently no pending visitor submissions in the moderation queue.
              </p>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
