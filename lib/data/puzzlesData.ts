import { GamePuzzle } from '@/types';
import { VALID_WORDS } from './wordsList';

export const presetPuzzles: GamePuzzle[] = [
  {
    id: 'puzzle-2026-11-08',
    puzzle_date: '2026-11-08',
    starting_word: 'COLD',
    target_word: 'FIRE',
    difficulty: 'moderate',
    min_steps: 5,
    hint: 'Path hint: COLD -> CORD -> CORE -> CARE -> DARE -> DIRE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-09',
    puzzle_date: '2026-11-09',
    starting_word: 'HOPE',
    target_word: 'FIRE',
    difficulty: 'moderate',
    min_steps: 4,
    hint: 'Path hint: HOPE -> HOLE -> SOLE -> SORE -> SIRE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-10',
    puzzle_date: '2026-11-10',
    starting_word: 'PURE',
    target_word: 'FIRE',
    difficulty: 'beginner',
    min_steps: 3,
    hint: 'Path hint: PURE -> PORE -> FORE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-11',
    puzzle_date: '2026-11-11',
    starting_word: 'WARM',
    target_word: 'FIRE',
    difficulty: 'moderate',
    min_steps: 5,
    hint: 'Path hint: WARM -> WARE -> WIRE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-12',
    puzzle_date: '2026-11-12',
    starting_word: 'CARE',
    target_word: 'FIRE',
    difficulty: 'beginner',
    min_steps: 3,
    hint: 'Path hint: CARE -> CORE -> FORE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-13',
    puzzle_date: '2026-11-13',
    starting_word: 'BIRD',
    target_word: 'FIRE',
    difficulty: 'moderate',
    min_steps: 4,
    hint: 'Path hint: BIRD -> BIND -> FIND -> FINE -> FIRE',
  },
  {
    id: 'puzzle-2026-11-14',
    puzzle_date: '2026-11-14',
    starting_word: 'GOLD',
    target_word: 'FIRE',
    difficulty: 'moderate',
    min_steps: 5,
    hint: 'Path hint: GOLD -> GORD -> CORD -> CORE -> FORE -> FIRE',
  },
];

// Returns deterministic puzzle for any given date
export function getDailyPuzzle(dateStr?: string): GamePuzzle {
  const targetDate = dateStr || new Date().toISOString().split('T')[0];
  const found = presetPuzzles.find((p) => p.puzzle_date === targetDate);
  if (found) return found;

  // Fallback deterministic rotation based on date hash
  const hash = targetDate.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = hash % presetPuzzles.length;
  const base = presetPuzzles[index];
  return {
    ...base,
    id: `puzzle-${targetDate}`,
    puzzle_date: targetDate,
  };
}

// Logic validation for game moves
export interface ValidationResult {
  valid: boolean;
  error?: string;
  lockedIndices?: number[];
}

export function validateMove(
  currentWord: string,
  newWord: string,
  targetWord: string = 'FIRE'
): ValidationResult {
  const current = currentWord.toUpperCase().trim();
  const next = newWord.toUpperCase().trim();
  const target = targetWord.toUpperCase().trim();

  if (next.length !== 4) {
    return { valid: false, error: 'Word must be exactly 4 letters.' };
  }

  if (next === current) {
    return { valid: false, error: 'Enter a new word that changes one letter.' };
  }

  if (!VALID_WORDS.has(next)) {
    return { valid: false, error: `"${next}" is not recognized in our English dictionary.` };
  }

  // Count differences
  let diffCount = 0;
  for (let i = 0; i < 4; i++) {
    if (current[i] !== next[i]) {
      diffCount++;
    }
  }

  if (diffCount !== 1) {
    return {
      valid: false,
      error: `You must change exactly ONE letter. (You changed ${diffCount} letters).`,
    };
  }

  // Check rule: If a letter was already in the correct position relative to target,
  // it must remain in that position in subsequent guesses!
  for (let i = 0; i < 4; i++) {
    if (current[i] === target[i] && next[i] !== target[i]) {
      return {
        valid: false,
        error: `Letter "${target[i]}" in position ${i + 1} is locked because it matches "${target}". You cannot change it!`,
      };
    }
  }

  // Identify locked indices
  const lockedIndices: number[] = [];
  for (let i = 0; i < 4; i++) {
    if (next[i] === target[i]) {
      lockedIndices.push(i);
    }
  }

  return { valid: true, lockedIndices };
}

