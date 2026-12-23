'use client';

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { LoadingState, ErrorState } from '@/components/ui/StateDisplay';
import { StorySubmission } from '@/types';
import { Check, X, Eye, Archive, Send, Mail, User } from 'lucide-react';

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<StorySubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [selectedSub, setSelectedSub] = useState<StorySubmission | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadSubmissions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/submissions', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load submissions.');
      setSubmissions(data.submissions || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load submissions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const updateSubmission = async (
    id: string,
    payload: { status?: string; admin_notes?: string; publishToArchive?: boolean }
  ) => {
    setBusyId(id);
    try {
      const res = await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Update failed.');
        return;
      }
      await loadSubmissions();
      setSelectedSub(null);
    } finally {
      setBusyId(null);
    }
  };

  const filtered = submissions.filter((s) => (filter === 'all' ? true : s.status === filter));

  return (
    <AdminLayout
      title="Visitor Story Submissions"
      subtitle="Workflow: Pending Review -> Approved -> Published (or Rejected / Archived). Contact details stay private."
    >
      {loading ? (
        <LoadingState message="Loading moderation queue..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadSubmissions} />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40">
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'pending', 'approved', 'published', 'rejected', 'archived'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-full font-display text-xs uppercase tracking-wider transition-colors ${
                    filter === tab
                      ? 'bg-heritage-charcoal text-heritage-gold'
                      : 'bg-heritage-beige text-heritage-charcoal hover:bg-heritage-gold/30'
                  }`}
                >
                  {tab} ({submissions.filter((s) => (tab === 'all' ? true : s.status === tab)).length})
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={loadSubmissions}
              className="font-display text-xs uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
            >
              Refresh
            </button>
          </div>

          {filtered.length > 0 ? (
            <div className="space-y-4">
              {filtered.map((sub) => (
                <div
                  key={sub.id}
                  className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-heritage-charcoal text-heritage-gold">
                        {sub.status}
                      </span>
                      {sub.consent_given && (
                        <span className="text-xs px-2 py-0.5 rounded bg-heritage-beige border border-heritage-gold/40 text-heritage-charcoal">
                          Consent Verified
                        </span>
                      )}
                      {!sub.display_name_consent && (
                        <span className="text-xs px-2 py-0.5 rounded bg-heritage-red/15 text-heritage-red">
                          Name Withheld
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">
                      {sub.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-heritage-charcoal/75 font-sans">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-heritage-red" aria-hidden="true" />
                        <strong>{sub.contributor_name}</strong>
                      </span>
                      {sub.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          {sub.email}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-heritage-charcoal/80 line-clamp-2 font-sans">
                      {sub.story_content}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSub(sub);
                        setNotesDraft(sub.admin_notes || '');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-heritage-beige border border-heritage-gold/45 hover:bg-heritage-gold/30 text-heritage-charcoal font-display text-xs uppercase tracking-wider flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect</span>
                    </button>

                    {sub.status !== 'published' && (
                      <button
                        type="button"
                        disabled={busyId === sub.id}
                        onClick={() => updateSubmission(sub.id, { publishToArchive: true })}
                        className="px-3.5 py-2 rounded-xl bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Approve &amp; Publish</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center rounded-2xl bg-heritage-beige-dark/40 border border-heritage-gold/35 text-sm text-heritage-charcoal/75">
              No submissions in &ldquo;{filter}&rdquo;.
            </div>
          )}

          {selectedSub && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/85 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-2xl bg-heritage-beige border-2 border-heritage-gold rounded-3xl p-6 sm:p-8 text-heritage-charcoal shadow-warm-lg space-y-5 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between border-b border-heritage-beige-dark pb-4">
                  <div>
                    <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
                      Moderation Review ({selectedSub.status})
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-heritage-charcoal mt-1">
                      {selectedSub.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSub(null)}
                    className="font-display text-xs uppercase text-heritage-charcoal/70 hover:text-heritage-red px-2 py-1"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-heritage-beige-dark/55 text-xs font-sans">
                  <div>
                    <span className="text-heritage-charcoal/65 block">Contributor Name:</span>
                    <strong>{selectedSub.contributor_name}</strong>
                  </div>
                  <div>
                    <span className="text-heritage-charcoal/65 block">Private Email:</span>
                    <span>{selectedSub.email || 'Not supplied'}</span>
                  </div>
                  <div>
                    <span className="text-heritage-charcoal/65 block">Display Name Consent:</span>
                    <strong>{selectedSub.display_name_consent ? 'Yes' : 'Anonymous only'}</strong>
                  </div>
                  <div>
                    <span className="text-heritage-charcoal/65 block">Related Tradition:</span>
                    <span>{selectedSub.related_tradition_slug || 'General'}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                    Submitted Story Text
                  </span>
                  <div className="p-4 rounded-xl bg-heritage-beige border border-heritage-gold/40 text-sm leading-relaxed whitespace-pre-line font-sans">
                    {selectedSub.story_content}
                  </div>
                </div>

                {selectedSub.signed_attachment_urls && selectedSub.signed_attachment_urls.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                      Private Submission Attachment (Signed Review Link)
                    </span>
                    {selectedSub.signed_attachment_urls.map((url, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden border border-heritage-gold/45 bg-heritage-charcoal">
                        <img src={url} alt="Submission attachment" className="w-full max-h-72 object-contain" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="admin-notes" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                    Curator Review Notes (Internal Only)
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={2}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm font-sans"
                  />
                </div>

                <div className="pt-4 border-t border-heritage-beige-dark flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={busyId === selectedSub.id}
                    onClick={() => updateSubmission(selectedSub.id, { status: 'archived', admin_notes: notesDraft })}
                    className="px-3.5 py-2 rounded-xl bg-heritage-beige-dark text-heritage-charcoal font-display text-xs uppercase tracking-wider flex items-center gap-1"
                  >
                    <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Archive</span>
                  </button>
                  <button
                    type="button"
                    disabled={busyId === selectedSub.id}
                    onClick={() => updateSubmission(selectedSub.id, { status: 'rejected', admin_notes: notesDraft })}
                    className="px-3.5 py-2 rounded-xl bg-heritage-red/15 text-heritage-red font-display text-xs uppercase tracking-wider flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reject</span>
                  </button>
                  <button
                    type="button"
                    disabled={busyId === selectedSub.id}
                    onClick={() => updateSubmission(selectedSub.id, { status: 'approved', admin_notes: notesDraft })}
                    className="px-3.5 py-2 rounded-xl bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase tracking-wider flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mark Approved</span>
                  </button>
                  {selectedSub.status !== 'published' && (
                    <button
                      type="button"
                      disabled={busyId === selectedSub.id}
                      onClick={() =>
                        updateSubmission(selectedSub.id, { publishToArchive: true, admin_notes: notesDraft })
                      }
                      className="px-4 py-2 rounded-xl bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider flex items-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Approve and Publish Story</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
