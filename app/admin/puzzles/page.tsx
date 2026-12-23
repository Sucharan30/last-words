'use client';

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { LoadingState, ErrorState } from '@/components/ui/StateDisplay';
import { GamePuzzle } from '@/types';
import { Plus, Flame, Calendar, Trash2 } from 'lucide-react';

export default function AdminPuzzlesPage() {
  const [puzzles, setPuzzles] = useState<GamePuzzle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [newDate, setNewDate] = useState('');
  const [newStart, setNewStart] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<'moderate' | 'challenging'>('challenging');
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadPuzzles = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/puzzles', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load puzzles.');
      setPuzzles(data.puzzles || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load puzzles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPuzzles();
  }, []);

  const handleAddPuzzle = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSaving(true);
    try {
      const res = await fetch('/api/admin/puzzles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          puzzle_date: newDate,
          starting_word: newStart,
          difficulty: newDifficulty,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Unable to verify or save puzzle.');
        return;
      }
      setModalOpen(false);
      setNewDate('');
      setNewStart('');
      await loadPuzzles();
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (puzzle: GamePuzzle) => {
    await fetch('/api/admin/puzzles', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: puzzle.id, active: !puzzle.active }),
    });
    await loadPuzzles();
  };

  const deletePuzzle = async (id: string) => {
    if (!confirm('Delete this puzzle?')) return;
    await fetch(`/api/admin/puzzles?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadPuzzles();
  };

  return (
    <AdminLayout
      title="Word Ladder Puzzle Management"
      subtitle="Every new starting word is automatically verified on the server to confirm a valid path to FIRE with zero pre-matched letters."
    >
      {loading ? (
        <LoadingState message="Loading puzzle roster..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadPuzzles} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40">
            <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/80">
              Verified Puzzles: {puzzles.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Puzzle</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {puzzles.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-heritage-beige-dark/45 border border-heritage-gold/40 flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-heritage-red flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {p.puzzle_date || 'Rotating'}
                    </span>
                    <span className="font-display text-[10px] uppercase px-2 py-0.5 rounded-full bg-heritage-charcoal text-heritage-gold">
                      {p.difficulty} ({p.min_steps} steps)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xl font-bold text-heritage-charcoal">
                    <span className="bg-heritage-beige px-2.5 py-1 rounded-lg border border-heritage-gold/40">
                      {p.starting_word}
                    </span>
                    <span className="text-heritage-orange text-sm">&rarr;</span>
                    <span className="bg-heritage-red text-heritage-beige px-2.5 py-1 rounded-lg">
                      {p.target_word}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleActive(p)}
                    className="px-3 py-1.5 rounded-lg bg-heritage-beige border border-heritage-gold/45 font-display text-xs uppercase"
                  >
                    {p.active ? 'Active' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePuzzle(p.id)}
                    className="p-2 rounded-lg bg-heritage-red/15 text-heritage-red"
                    aria-label={`Delete puzzle ${p.starting_word}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {modalOpen && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/85 backdrop-blur-sm"
            >
              <div className="relative w-full max-w-md bg-heritage-beige border-2 border-heritage-gold rounded-3xl p-6 sm:p-8 text-heritage-charcoal shadow-warm-lg space-y-5">
                <div className="flex items-center justify-between border-b border-heritage-beige-dark pb-3">
                  <h3 className="font-serif text-2xl font-medium flex items-center gap-2">
                    <Flame className="w-5 h-5 text-heritage-orange" aria-hidden="true" />
                    <span>Add Verified Puzzle</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="font-display text-xs uppercase text-heritage-charcoal/70"
                  >
                    Cancel
                  </button>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-heritage-red/10 border border-heritage-red text-heritage-red text-xs font-medium">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleAddPuzzle} className="space-y-4">
                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Display Date</label>
                    <input
                      type="date"
                      required
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-display text-xs uppercase block mb-1">
                      Starting 4-Letter Word (No letters matching FIRE in position)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      placeholder="e.g. CLAY"
                      value={newStart}
                      onChange={(e) => setNewStart(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="font-display text-xs uppercase block mb-1">Difficulty</label>
                    <select
                      value={newDifficulty}
                      onChange={(e) => setNewDifficulty(e.target.value as 'moderate' | 'challenging')}
                      className="w-full px-3 py-2 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 text-sm"
                    >
                      <option value="moderate">Moderate</option>
                      <option value="challenging">Challenging</option>
                    </select>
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
                      {saving ? 'Verifying...' : 'Verify and Save'}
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
