import { NextRequest, NextResponse } from 'next/server';
import { validateWordStep } from '@/lib/server/gameEngine';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { currentWord, nextWord, targetWord = 'FIRE' } = body || {};

    if (!currentWord || !nextWord) {
      return NextResponse.json(
        { valid: false, error: 'Both current word and next guess are required.', isSolved: false },
        { status: 400 }
      );
    }

    const result = validateWordStep(String(currentWord), String(nextWord), String(targetWord));
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { valid: false, error: 'Invalid request payload.', isSolved: false },
      { status: 400 }
    );
  }
}
