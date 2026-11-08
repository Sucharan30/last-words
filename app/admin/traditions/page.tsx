'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { Tradition } from '@/types';
import { Sparkles, ExternalLink, Edit, Eye, CheckCircle2 } from 'lucide-react';

export default function AdminTraditionsPage() {
  const [traditions, setTraditions] = useState<Tradition[]>(sampleTraditions);
  const [editingTradition, setEditingTradition] = useState<Tradition | null>(null);

  return (
    <AdminLayout
      title="Manage Cultural Traditions"
      subtitle="Review and edit the ritual descriptions, key elements, and historical commentary."
    >
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {traditions.map((tradition) => (
            <div
              key={tradition.id}
              className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-parsi-indigo/10 text-parsi-indigo">
                    {tradition.category}
                  </span>
                  <a
                    href={`/traditions/${tradition.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-parsi-orange font-semibold flex items-center gap-1 hover:underline"
                  >
                    <span>View Public Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-parsi-beige shrink-0 border border-parsi-gold/30">
                    <img src={tradition.image_url} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-parsi-indigo">
                      {tradition.title}
                    </h3>
                    <p className="text-xs text-parsi-indigo/60 font-sans">
                      /{tradition.slug}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-parsi-indigo/80 leading-relaxed font-sans line-clamp-2">
                  {tradition.description}
                </p>

                {tradition.key_elements && (
                  <div className="pt-2 border-t border-parsi-beige">
                    <span className="text-[11px] font-semibold text-parsi-indigo/70 block mb-1">
                      Key Elements ({tradition.key_elements.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tradition.key_elements.slice(0, 3).map((k, i) => (
                        <span key={i} className="text-[10px] bg-parsi-beige/50 px-2 py-0.5 rounded text-parsi-indigo/80">
                          {k}
                        </span>
                      ))}
                      {tradition.key_elements.length > 3 && (
                        <span className="text-[10px] text-parsi-indigo/50">+{tradition.key_elements.length - 3} more</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-parsi-beige flex justify-end">
                <button
                  onClick={() => setEditingTradition(tradition)}
                  className="px-4 py-1.5 rounded-lg bg-parsi-beige/70 hover:bg-parsi-beige text-parsi-indigo text-xs font-semibold flex items-center gap-1.5"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        {editingTradition && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-xl bg-parsi-ivory border-2 border-parsi-gold rounded-3xl p-6 sm:p-8 text-parsi-indigo shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-parsi-beige pb-3">
                <h3 className="font-serif text-2xl font-bold text-parsi-indigo">
                  Edit Tradition: {editingTradition.title}
                </h3>
                <button
                  onClick={() => setEditingTradition(null)}
                  className="text-xs uppercase font-semibold text-parsi-indigo/60 hover:text-parsi-indigo"
                >
                  Close
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Subtitle / Summary
                  </label>
                  <input
                    type="text"
                    value={editingTradition.subtitle || ''}
                    onChange={(e) =>
                      setEditingTradition({ ...editingTradition, subtitle: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingTradition.description}
                    onChange={(e) =>
                      setEditingTradition({ ...editingTradition, description: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Historical Significance
                  </label>
                  <textarea
                    rows={3}
                    value={editingTradition.historical_significance || ''}
                    onChange={(e) =>
                      setEditingTradition({
                        ...editingTradition,
                        historical_significance: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-parsi-beige flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingTradition(null)}
                  className="px-4 py-2 rounded-xl bg-parsi-beige text-parsi-indigo text-xs font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTraditions((prev) =>
                      prev.map((t) => (t.id === editingTradition.id ? editingTradition : t))
                    );
                    setEditingTradition(null);
                  }}
                  className="px-6 py-2 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs font-semibold uppercase tracking-wider shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

