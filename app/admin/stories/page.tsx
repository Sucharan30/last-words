'use client';

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { LoadingState, ErrorState } from '@/components/ui/StateDisplay';
import { Story } from '@/types';
import { Plus, Trash2, ExternalLink, Upload, Star, Archive } from 'lucide-react';

export default function AdminStoriesPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [contributorName, setContributorName] = useState('');
  const [contributorAge, setContributorAge] = useState('');
  const [contributorLocation, setContributorLocation] = useState('');
  const [traditionSlug, setTraditionSlug] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadStories = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/stories', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load stories.');
      setStories(data.stories || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load stories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'stories');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Image upload failed.');
        return;
      }
      setFeaturedImage(data.publicUrl);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          contributor_name: contributorName || 'Community Member',
          contributor_age: contributorAge || null,
          contributor_location: contributorLocation || null,
          tradition_slug: traditionSlug || null,
          featured_image: featuredImage || null,
          content,
          published: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Unable to create story.');
        return;
      }
      setModalOpen(false);
      setTitle('');
      setContributorName('');
      setContributorAge('');
      setContributorLocation('');
      setTraditionSlug('');
      setContent('');
      setFeaturedImage('');
      await loadStories();
    } finally {
      setSaving(false);
    }
  };

  const patchStory = async (id: string, updates: Record<string, unknown>) => {
    const res = await fetch('/api/admin/stories', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...updates }),
    });
    if (res.ok) {
      await loadStories();
    }
  };

  const deleteStory = async (id: string) => {
    if (!confirm('Delete this story record permanently?')) return;
    const res = await fetch(`/api/admin/stories?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      await loadStories();
    }
  };

  return (
    <AdminLayout
      title="Manage Community Stories"
      subtitle="Add verified oral histories, upload story photographs, toggle featured status, publish, or archive."
    >
      {loading ? (
        <LoadingState message="Loading stories..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadStories} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40">
            <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
              Total Stories: {stories.length}
            </span>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Story</span>
            </button>
          </div>

          {stories.length > 0 ? (
            <div className="space-y-4">
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="p-6 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[11px] uppercase px-2.5 py-0.5 rounded-full bg-heritage-charcoal text-heritage-gold">
                        {story.archived ? 'Archived' : story.published ? 'Published' : 'Draft'}
                      </span>
                      {story.featured && (
                        <span className="font-display text-[11px] uppercase px-2.5 py-0.5 rounded-full bg-heritage-orange text-heritage-charcoal">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">
                      {story.title}
                    </h3>
                    <p className="text-xs text-heritage-charcoal/75 font-sans">
                      {story.contributor_name}
                      {story.contributor_location ? ` | ${story.contributor_location}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => patchStory(story.id, { featured: !story.featured })}
                      className="px-3 py-1.5 rounded-lg bg-heritage-beige border border-heritage-gold/45 text-heritage-charcoal font-display text-xs uppercase flex items-center gap-1"
                    >
                      <Star className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
                      <span>{story.featured ? 'Unfeature' : 'Feature'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => patchStory(story.id, { published: !story.published })}
                      className="px-3 py-1.5 rounded-lg bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase"
                    >
                      {story.published ? 'Unpublish' : 'Publish'}
                    </button>

                    <button
                      type="button"
                      onClick={() => patchStory(story.id, { archived: !story.archived })}
                      className="px-3 py-1.5 rounded-lg bg-heritage-beige-dark text-heritage-charcoal font-display text-xs uppercase flex items-center gap-1"
                    >
                      <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{story.archived ? 'Restore' : 'Archive'}</span>
                    </button>

                    {story.published && !story.archived && (
                      <a
                        href={`/stories/${story.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-heritage-beige border border-heritage-gold/40 text-heritage-charcoal"
                        aria-label={`View ${story.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteStory(story.id)}
                      className="p-2 rounded-lg bg-heritage-red/15 text-heritage-red"
                      aria-label={`Delete ${story.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center rounded-2xl bg-heritage-beige-dark/40 border border-heritage-gold/35 text-sm text-heritage-charcoal/80">
              No community stories in the database yet. Approve a visitor submission or click &ldquo;Add Story&rdquo; to publish an authentic consented oral history.
            </div>
          )}

          {modalOpen && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/85 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-xl bg-heritage-beige border-2 border-heritage-gold rounded-3xl p-6 sm:p-8 text-heritage-charcoal shadow-warm-lg space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-heritage-beige-dark pb-3">
                  <h3 className="font-serif text-2xl font-medium">Add Community Story</h3>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="font-display text-xs uppercase text-heritage-charcoal/70"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handleCreateStory} className="space-y-4">
                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-display text-xs uppercase block mb-1">Contributor</label>
                      <input
                        type="text"
                        value={contributorName}
                        onChange={(e) => setContributorName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-display text-xs uppercase block mb-1">Age (Optional)</label>
                      <input
                        type="text"
                        value={contributorAge}
                        onChange={(e) => setContributorAge(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-display text-xs uppercase block mb-1">Location</label>
                      <input
                        type="text"
                        value={contributorLocation}
                        onChange={(e) => setContributorLocation(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Story Photograph</label>
                    <div className="flex items-center gap-3">
                      <label className="px-3 py-2 rounded-xl bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase cursor-pointer flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uploadingImage ? 'Uploading...' : 'Upload Photo'}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                      {featuredImage && <span className="text-xs text-heritage-red">Photo uploaded</span>}
                    </div>
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Story Content</label>
                    <textarea
                      rows={5}
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-heritage-beige-dark font-display text-xs uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2 rounded-xl bg-heritage-red text-heritage-beige font-display text-xs uppercase"
                    >
                      {saving ? 'Saving...' : 'Save and Publish'}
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
