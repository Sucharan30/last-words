import { NextRequest, NextResponse } from 'next/server';
import { getNextSingleHintWord } from '@/lib/server/gameEngine';

const MAX_HINTS_PER_ROUND = 3;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { currentWord, targetWord = 'FIRE', hintsUsed = 0 } = body || {};

    const used = Number(hintsUsed) || 0;
    if (used >= MAX_HINTS_PER_ROUND) {
      return NextResponse.json(
        {
          error: `You have reached the maximum of ${MAX_HINTS_PER_ROUND} hints for this round.`,
          hintsRemaining: 0,
        },
        { status: 400 }
      );
    }

    if (!currentWord || typeof currentWord !== 'string' || currentWord.trim().length !== 4) {
      return NextResponse.json(
        { error: 'A valid 4-letter current word is required.' },
        { status: 400 }
      );
    }

    const nextWord = getNextSingleHintWord(currentWord, String(targetWord));
    if (!nextWord) {
      return NextResponse.json(
        { error: 'Unable to determine a next step from this word.' },
        { status: 400 }
      );
    }

    const newHintsUsed = used + 1;
    return NextResponse.json({
      nextWord,
      hintsUsed: newHintsUsed,
      hintsRemaining: Math.max(0, MAX_HINTS_PER_ROUND - newHintsUsed),
    });
  } catch {
    return NextResponse.json({ error: 'Unable to provide a hint right now.' }, { status: 400 });
  }
}
