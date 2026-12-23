import { NextRequest, NextResponse } from 'next/server';
import { createAdminServiceClient, verifyAdminSession } from '@/lib/supabase/server';
import { findShortestPath } from '@/lib/server/gameEngine';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { data, error: dbErr } = await db
    .from('game_puzzles')
    .select('*')
    .order('puzzle_date', { ascending: false });

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ puzzles: data || [] });
}

export async function POST(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  const startingWord = String(body.starting_word || '').trim().toUpperCase();
  const targetWord = 'FIRE';
  const puzzleDate = String(body.puzzle_date || '').trim();

  if (!/^[A-Z]{4}$/.test(startingWord)) {
    return NextResponse.json({ error: 'Starting word must be 4 letters.' }, { status: 400 });
  }

  // Ensure no letter matches FIRE in the starting position
  for (let i = 0; i < 4; i++) {
    if (startingWord[i] === targetWord[i]) {
      return NextResponse.json(
        { error: `Starting word "${startingWord}" has a pre-matched letter at position ${i + 1}. Choose a word with zero letters matching FIRE in position.` },
        { status: 400 }
      );
    }
  }

  // Mathematically verify a valid solution path to FIRE exists
  const shortestPath = findShortestPath(startingWord, targetWord);
  if (!shortestPath) {
    return NextResponse.json(
      { error: `No valid dictionary word-ladder chain exists from "${startingWord}" to "FIRE".` },
      { status: 400 }
    );
  }

  const minSteps = shortestPath.length - 1;
  const { data: puzzle, error: insertErr } = await db
    .from('game_puzzles')
    .insert([
      {
        puzzle_date: puzzleDate || null,
        starting_word: startingWord,
        target_word: targetWord,
        difficulty: body.difficulty || (minSteps >= 7 ? 'challenging' : 'moderate'),
        min_steps: minSteps,
        active: body.active !== false,
        metadata: { theme: body.theme || 'Heritage Word Ladder' },
      },
    ])
    .select()
    .single();

  if (insertErr || !puzzle) {
    return NextResponse.json({ error: insertErr?.message || 'Unable to create puzzle.' }, { status: 500 });
  }

  // Store solution chain privately in game_puzzle_solutions
  await db.from('game_puzzle_solutions').insert([
    {
      puzzle_id: puzzle.id,
      solution_chain: shortestPath,
    },
  ]);

  return NextResponse.json({ puzzle, verifiedSteps: minSteps }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: 'Puzzle ID required.' }, { status: 400 });

  const { data, error: dbErr } = await db
    .from('game_puzzles')
    .update({ active: Boolean(body.active) })
    .eq('id', body.id)
    .select()
    .single();

  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ puzzle: data });
}

export async function DELETE(request: NextRequest) {
  const { isAdmin, error } = await verifyAdminSession();
  if (!isAdmin) return NextResponse.json({ error: error || 'Unauthorised' }, { status: 401 });

  const db = createAdminServiceClient();
  if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Puzzle ID required.' }, { status: 400 });

  const { error: dbErr } = await db.from('game_puzzles').delete().eq('id', id);
  if (dbErr) return NextResponse.json({ error: dbErr.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
