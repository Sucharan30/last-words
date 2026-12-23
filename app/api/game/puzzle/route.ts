import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { fallbackPublicPuzzles } from '@/lib/server/gameEngine';
import { GamePuzzle } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const excludeId = searchParams.get('exclude');
  const roundParam = parseInt(searchParams.get('round') || '0', 10);

  let puzzles: GamePuzzle[] = [];

  try {
    const supabase = createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('game_puzzles')
        .select('id, puzzle_date, starting_word, target_word, difficulty, min_steps, active, metadata')
        .eq('active', true)
        .order('puzzle_date', { ascending: true });

      if (!error && data && data.length > 0) {
        puzzles = data.map((row) => ({
          ...row,
          starting_word: String(row.starting_word).trim().toUpperCase(),
          target_word: String(row.target_word).trim().toUpperCase(),
        })) as GamePuzzle[];
      }
    }
  } catch (err) {
    console.error('Error loading puzzle from Supabase:', err);
  }

  if (puzzles.length === 0) {
    puzzles = fallbackPublicPuzzles;
  }

  const todayStr = new Date().toISOString().split('T')[0];

  // If requesting a fresh round or excluding current puzzle, pick a different puzzle
  let selected: GamePuzzle | undefined;
  if (excludeId || roundParam > 0) {
    const pool = excludeId ? puzzles.filter((p) => p.id !== excludeId) : puzzles;
    const activePool = pool.length > 0 ? pool : puzzles;
    const idx = roundParam > 0 ? roundParam % activePool.length : Math.floor(Math.random() * activePool.length);
    selected = activePool[idx];
  } else {
    selected = puzzles.find((p) => p.puzzle_date === todayStr);
    if (!selected) {
      const hash = todayStr.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      selected = puzzles[hash % puzzles.length];
    }
  }

  return NextResponse.json({
    puzzle: {
      id: selected.id,
      puzzle_date: selected.puzzle_date,
      starting_word: selected.starting_word,
      target_word: selected.target_word,
      difficulty: selected.difficulty,
      min_steps: selected.min_steps,
    },
    maxHints: 3,
  });
}
