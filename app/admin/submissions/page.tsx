'use client';

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/lib/services/contentService';
import { Submission } from '@/types';
import { Check, X, Eye, Clock, ShieldCheck, Mail, Calendar, User, AlertCircle } from 'lucide-react';

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const data = await contentService.getAdminSubmissions();
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const handleStatusChange = async (id: string, newStatus: 'approved' | 'rejected') => {
    await contentService.updateSubmissionStatus(id, newStatus);
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
    if (selectedSub && selectedSub.id === id) {
      setSelectedSub({ ...selectedSub, status: newStatus });
    }
  };

  const filtered = submissions.filter((s) => {
    if (filter === 'all') return true;
    return s.status === filter;
  });

  return (
    <AdminLayout
      title="Visitor Story Submissions"
      subtitle="Review community contributions, verify consent, and approve memoirs before publication."
    >
      <div className="space-y-6">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm">
          <div className="flex items-center gap-2">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  filter === tab
                    ? 'bg-parsi-indigo text-parsi-gold shadow-sm'
                    : 'bg-parsi-beige/40 text-parsi-indigo/70 hover:bg-parsi-beige'
                }`}
              >
                {tab} ({submissions.filter((s) => (tab === 'all' ? true : s.status === tab)).length})
              </button>
            ))}
          </div>

          <button
            onClick={loadSubmissions}
            className="text-xs uppercase tracking-wider font-semibold text-parsi-orange hover:text-parsi-orange-hover"
          >
            Refresh Queue
          </button>
        </div>

        {/* Submissions List */}
        <div className="space-y-4">
          {filtered.map((sub) => (
            <div
              key={sub.id}
              className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full ${
                      sub.status === 'pending'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : sub.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-red-100 text-red-800 border border-red-300'
                    }`}
                  >
                    {sub.status}
                  </span>
                  <span className="text-xs text-parsi-indigo/50">
                    ID: {sub.id}
                  </span>
                  {sub.consent_given && (
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Consent Verified
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-parsi-indigo">
                  {sub.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-xs text-parsi-indigo/70">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-parsi-orange" />
                    <strong>{sub.contributor_name}</strong>
                  </span>
                  {sub.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-parsi-indigo/50" />
                      {sub.email}
                    </span>
                  )}
                  <span>Category: {sub.category || 'General'}</span>
                </div>

                <p className="text-xs sm:text-sm text-parsi-indigo/80 line-clamp-2 italic font-serif">
                  &ldquo;{sub.story_content}&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setSelectedSub(sub)}
                  className="px-3.5 py-2 rounded-xl bg-parsi-beige/70 hover:bg-parsi-beige text-parsi-indigo text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>

                {sub.status !== 'approved' && (
                  <button
                    onClick={() => handleStatusChange(sub.id, 'approved')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Approve submission"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                )}

                {sub.status !== 'rejected' && (
                  <button
                    onClick={() => handleStatusChange(sub.id, 'rejected')}
                    className="px-3.5 py-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Reject submission"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="p-12 text-center rounded-2xl bg-parsi-ivory border border-parsi-beige text-sm text-parsi-indigo/60">
              No submissions found for status &ldquo;{filter}&rdquo;.
            </div>
          )}
        </div>

        {/* Modal: Full Inspect Dialog */}
        {selectedSub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-parsi-ivory border-2 border-parsi-gold rounded-3xl p-6 sm:p-8 text-parsi-indigo shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-parsi-beige pb-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-parsi-orange font-semibold">
                    Submission Inspection
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-parsi-indigo">
                    {selectedSub.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedSub(null)}
                  className="text-xs uppercase font-semibold text-parsi-indigo/60 hover:text-parsi-indigo px-2 py-1"
                >
                  Close
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-parsi-beige/40">
                  <div>
                    <span className="text-parsi-indigo/60 block text-[11px]">Contributor:</span>
                    <strong>{selectedSub.contributor_name}</strong>
                  </div>
                  <div>
                    <span className="text-parsi-indigo/60 block text-[11px]">Email:</span>
                    <span>{selectedSub.email || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-parsi-indigo/60 block text-[11px]">Category:</span>
                    <span className="capitalize">{selectedSub.category || 'General'}</span>
                  </div>
                  <div>
                    <span className="text-parsi-indigo/60 block text-[11px]">Current Status:</span>
                    <strong className="capitalize">{selectedSub.status}</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Full Story Text:
                  </span>
                  <p className="p-4 rounded-xl bg-parsi-ivory-light border border-parsi-beige-dark/40 text-parsi-indigo/90 leading-relaxed whitespace-pre-line font-sans text-sm">
                    {selectedSub.story_content}
                  </p>
                </div>

                {selectedSub.image_url && (
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                      Attached Image:
                    </span>
                    <div className="rounded-xl overflow-hidden border border-parsi-gold/40 max-h-60">
                      <img src={selectedSub.image_url} alt="Attached submission" className="w-full h-full object-cover" />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-parsi-beige flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    handleStatusChange(selectedSub.id, 'rejected');
                    setSelectedSub(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 text-xs font-semibold"
                >
                  Reject
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(selectedSub.id, 'approved');
                    setSelectedSub(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  Approve for Publication
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

