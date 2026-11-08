'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { presetPuzzles } from '@/lib/data/puzzlesData';
import { GamePuzzle } from '@/types';
import { Plus, Flame, Calendar, Trophy, Sparkles, Trash2, CheckCircle2 } from 'lucide-react';

export default function AdminPuzzlesPage() {
  const [puzzles, setPuzzles] = useState<GamePuzzle[]>(presetPuzzles);
  const [modalOpen, setModalOpen] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [newStart, setNewStart] = useState('');
  const [newHint, setNewHint] = useState('');
  const [newMinSteps, setNewMinSteps] = useState(4);
  const [newDifficulty, setNewDifficulty] = useState<'beginner' | 'moderate' | 'challenging'>('moderate');

  const handleAddPuzzle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDate || newStart.length !== 4) return;

    const newEntry: GamePuzzle = {
      id: 'puzzle-' + newDate,
      puzzle_date: newDate,
      starting_word: newStart.toUpperCase(),
      target_word: 'FIRE',
      difficulty: newDifficulty,
      min_steps: newMinSteps,
      hint: newHint || undefined,
    };

    setPuzzles([newEntry, ...puzzles]);
    setModalOpen(false);
    setNewDate('');
    setNewStart('');
    setNewHint('');
  };

  const handleDelete = (id: string) => {
    setPuzzles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <AdminLayout
      title="Daily Word Game Management"
      subtitle="Configure daily 4-letter starting words, difficulty levels, and hints leading to FIRE."
    >
      <div className="space-y-6">
        
        {/* Action Bar */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/70">
            Configured Puzzles: {puzzles.length}
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Daily Puzzle</span>
          </button>
        </div>

        {/* Puzzles List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {puzzles.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-parsi-orange flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {p.puzzle_date}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-parsi-indigo/10 text-parsi-indigo">
                    {p.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xl font-bold text-parsi-indigo">
                  <span className="bg-parsi-beige/60 px-2.5 py-1 rounded-lg">{p.starting_word}</span>
                  <span className="text-parsi-orange text-sm">→</span>
                  <span className="bg-parsi-orange/20 text-parsi-orange border border-parsi-orange px-2.5 py-1 rounded-lg">
                    {p.target_word}
                  </span>
                </div>

                {p.hint && (
                  <p className="text-xs text-parsi-indigo/70 font-sans line-clamp-1 italic">
                    Hint: {p.hint}
                  </p>
                )}
              </div>

              <button
                onClick={() => handleDelete(p.id)}
                className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                title="Delete puzzle"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Schedule Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-parsi-ivory border-2 border-parsi-gold rounded-3xl p-6 sm:p-8 text-parsi-indigo shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-parsi-beige pb-3">
                <h3 className="font-serif text-2xl font-bold text-parsi-indigo flex items-center gap-2">
                  <Flame className="w-5 h-5 text-parsi-orange" />
                  <span>Schedule Puzzle</span>
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-xs uppercase font-semibold text-parsi-indigo/60 hover:text-parsi-indigo"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleAddPuzzle} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Puzzle Date (YYYY-MM-DD)
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Starting 4-Letter Word
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    placeholder="e.g. WARM"
                    value={newStart}
                    onChange={(e) => setNewStart(e.target.value.toUpperCase())}
                    className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-mono uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                      Difficulty
                    </label>
                    <select
                      value={newDifficulty}
                      onChange={(e) => setNewDifficulty(e.target.value as any)}
                      className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="moderate">Moderate</option>
                      <option value="challenging">Challenging</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                      Par / Min Steps
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={10}
                      value={newMinSteps}
                      onChange={(e) => setNewMinSteps(parseInt(e.target.value) || 4)}
                      className="w-full px-4 py-2 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                    Solution Hint
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. WARM -> WARE -> WIRE -> FIRE"
                    value={newHint}
                    onChange={(e) => setNewHint(e.target.value)}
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
                    Add Puzzle to Schedule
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

