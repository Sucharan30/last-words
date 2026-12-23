'use client';

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { LoadingState, ErrorState } from '@/components/ui/StateDisplay';
import { Tradition } from '@/types';
import { Plus, Edit, ExternalLink, Upload } from 'lucide-react';

export default function AdminTraditionsPage() {
  const [traditions, setTraditions] = useState<Tradition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Tradition | null>(null);
  const [creating, setCreating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadTraditions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/traditions', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load traditions.');
      setTraditions(data.traditions || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load traditions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTraditions();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'traditions');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Upload failed.');
        return;
      }
      setEditing({ ...editing, image_url: data.publicUrl });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const method = creating ? 'POST' : 'PATCH';
      const res = await fetch('/api/admin/traditions', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Unable to save tradition.');
        return;
      }
      setEditing(null);
      setCreating(false);
      await loadTraditions();
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Manage Cultural Traditions"
      subtitle="Add new traditions, upload authentic photographs, and update ritual explanations in Supabase."
    >
      {loading ? (
        <LoadingState message="Loading traditions..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadTraditions} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40">
            <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
              Configured Traditions: {traditions.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setCreating(true);
                setEditing({
                  id: '',
                  title: '',
                  slug: '',
                  subtitle: '',
                  description: '',
                  content: '',
                  historical_significance: '',
                  key_elements: [],
                  related_traditions: [],
                  image_url: null,
                  category: 'ceremonies',
                  display_order: traditions.length + 1,
                  published: true,
                });
              }}
              className="px-4 py-2 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Tradition</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {traditions.map((tr) => (
              <div
                key={tr.id}
                className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[11px] uppercase px-2.5 py-0.5 rounded-full bg-heritage-charcoal text-heritage-gold">
                      {tr.category}
                    </span>
                    <a
                      href={`/traditions/${tr.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-heritage-red font-display uppercase flex items-center gap-1"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">
                    {tr.title}
                  </h3>
                  <p className="text-xs text-heritage-charcoal/80 line-clamp-2 font-sans">
                    {tr.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-heritage-beige-dark flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setCreating(false);
                      setEditing(tr);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-heritage-beige border border-heritage-gold/45 font-display text-xs uppercase flex items-center gap-1.5 text-heritage-charcoal"
                  >
                    <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {editing && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/85 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-2xl bg-heritage-beige border-2 border-heritage-gold rounded-3xl p-6 sm:p-8 text-heritage-charcoal shadow-warm-lg space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-heritage-beige-dark pb-3">
                  <h3 className="font-serif text-2xl font-medium">
                    {creating ? 'Add New Tradition' : `Edit: ${editing.title}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="font-display text-xs uppercase text-heritage-charcoal/70"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-display text-xs uppercase block mb-1">Title</label>
                      <input
                        type="text"
                        required
                        value={editing.title}
                        onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-display text-xs uppercase block mb-1">Category</label>
                      <select
                        value={editing.category}
                        onChange={(e) =>
                          setEditing({ ...editing, category: e.target.value as Tradition['category'] })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                      >
                        <option value="ceremonies">Ceremonies</option>
                        <option value="festivals">Festivals</option>
                        <option value="prayers">Prayers</option>
                        <option value="food">Food</option>
                        <option value="community">Community</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={editing.subtitle || ''}
                      onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Short Description</label>
                    <textarea
                      rows={2}
                      required
                      value={editing.description}
                      onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Detailed Content</label>
                    <textarea
                      rows={5}
                      required
                      value={editing.content}
                      onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    />
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Photograph</label>
                    <div className="flex items-center gap-3">
                      <label className="px-3 py-2 rounded-xl bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase cursor-pointer flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uploading ? 'Uploading...' : 'Upload Tradition Image'}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                      {editing.image_url && <span className="text-xs text-heritage-red">Image set</span>}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-heritage-beige-dark">
                    <button
                      type="button"
                      onClick={() => setEditing(null)}
                      className="px-4 py-2 rounded-xl bg-heritage-beige-dark font-display text-xs uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2 rounded-xl bg-heritage-red text-heritage-beige font-display text-xs uppercase"
                    >
                      {saving ? 'Saving...' : 'Save Tradition'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
