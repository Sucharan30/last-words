'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { sampleStories } from '@/lib/data/storiesData';
import { Story } from '@/types';
import { Plus, Check, X, Edit, Trash2, ExternalLink, MapPin, Sparkles } from 'lucide-react';

export default function AdminStoriesPage() {
  const [stories, setStories] = useState<Story[]>(sampleStories);
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContributor, setNewContributor] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTradition, setNewTradition] = useState('sacred-fire');

  const togglePublish = (id: string) => {
    setStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, published: !s.published } : s))
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this story?')) {
      setStories((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleAddStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const slug = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newStory: Story = {
      id: 's-' + Date.now(),
      title: newTitle,
      slug,
      short_description: newContent.slice(0, 160) + '...',
      content: newContent,
      contributor_name: newContributor || 'Elder Contributor',
      contributor_location: newLocation || 'Mumbai, India',
      tradition_slug: newTradition,
      featured_image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
      published: true,
      featured: false,
      created_at: new Date().toISOString(),
    };

    setStories([newStory, ...stories]);
    setModalOpen(false);
    setNewTitle('');
    setNewContributor('');
    setNewLocation('');
    setNewContent('');
  };

  return (
    <AdminLayout
      title="Manage Community Stories"
      subtitle="Edit existing oral history memoirs, toggle publication status, or add newly verified recordings."
    >
      <div className="space-y-6">
        
        {/* Action Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/70">
            Total Stories: {stories.length}
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Story</span>
          </button>
        </div>

        {/* Stories Table/List */}
        <div className="space-y-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-parsi-beige shrink-0 border border-parsi-gold/30">
                  <img src={story.featured_image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-parsi-indigo">
                      {story.title}
                    </h3>
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        story.published
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {story.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-parsi-indigo/70">
                    By <strong>{story.contributor_name}</strong> {story.contributor_location && `• ${story.contributor_location}`}
                  </p>
                  <p className="text-xs text-parsi-indigo/80 line-clamp-1 italic font-serif">
                    &ldquo;{story.short_description}&rdquo;
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => togglePublish(story.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    story.published
                      ? 'bg-amber-100 hover:bg-amber-200 text-amber-800'
                      : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                  }`}
                >
                  {story.published ? 'Unpublish' : 'Publish'}
                </button>

                <a
                  href={`/stories/${story.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-parsi-beige hover:bg-parsi-beige-dark text-parsi-indigo transition-colors"
                  title="View on public site"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={() => handleDelete(story.id)}
                  className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                  title="Delete story"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Story Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-xl bg-parsi-ivory border-2 border-parsi-gold rounded-3xl p-6 sm:p-8 text-parsi-indigo shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-parsi-beige pb-3">
                <h3 className="font-serif text-2xl font-bold text-parsi-indigo">
                  Add New Community Story
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-xs uppercase font-semibold text-parsi-indigo/60 hover:text-parsi-indigo"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleAddStory} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Story Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Memory of Navroz in Dadar"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                      Contributor Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Cyrus Mistry"
                      value={newContributor}
                      onChange={(e) => setNewContributor(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mumbai, India"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Linked Tradition
                  </label>
                  <select
                    value={newTradition}
                    onChange={(e) => setNewTradition(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                  >
                    <option value="sacred-fire">Atash (The Sacred Fire)</option>
                    <option value="navjote">Navjote Ceremony</option>
                    <option value="navroz">Jamshedi Navroz</option>
                    <option value="lagan">Lagan (Parsi Weddings)</option>
                    <option value="culinary-heritage">Parsi Culinary Traditions</option>
                    <option value="gahambars">Gahambars</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Full Story Text
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Enter the full oral narrative..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-parsi-beige text-parsi-indigo text-xs font-semibold uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs font-semibold uppercase tracking-wider shadow-sm"
                  >
                    Save & Publish Story
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

