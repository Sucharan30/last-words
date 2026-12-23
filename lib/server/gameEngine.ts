import { COMMON_FOUR_LETTER_WORDS } from './gameDictionary';
import { GamePuzzle } from '@/types';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface ServerMoveValidation {
  valid: boolean;
  error?: string;
  isSolved: boolean;
}

/**
 * Returns all valid 4-letter dictionary neighbours differing by exactly 1 character.
 */
export function getNeighbours(word: string): string[] {
  const upper = word.toUpperCase();
  const neighbours: string[] = [];

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < ALPHABET.length; j++) {
      const ch = ALPHABET[j];
      if (ch === upper[i]) continue;
      const candidate = upper.slice(0, i) + ch + upper.slice(i + 1);
      if (COMMON_FOUR_LETTER_WORDS.has(candidate)) {
        neighbours.push(candidate);
      }
    }
  }
  return neighbours;
}

/**
 * Breadth-First Search finding the shortest valid chain from startWord to targetWord.
 * Used both for validating new admin-created puzzles and for computing single-step hints.
 */
export function findShortestPath(
  startWord: string,
  targetWord: string = 'FIRE'
): string[] | null {
  const start = startWord.toUpperCase().trim();
  const target = targetWord.toUpperCase().trim();

  if (start.length !== 4 || target.length !== 4) return null;
  if (!COMMON_FOUR_LETTER_WORDS.has(start) || !COMMON_FOUR_LETTER_WORDS.has(target)) {
    return null;
  }
  if (start === target) return [start];

  const queue: string[] = [start];
  const parent = new Map<string, string | null>();
  parent.set(start, null);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const neighbours = getNeighbours(current);

    for (const next of neighbours) {
      if (!parent.has(next)) {
        parent.set(next, current);
        if (next === target) {
          const path: string[] = [];
          let cursor: string | null = target;
          while (cursor) {
            path.unshift(cursor);
            cursor = parent.get(cursor) ?? null;
          }
          return path;
        }
        queue.push(next);
      }
    }
  }

  return null;
}

/**
 * Validates a single player move:
 * - Must be 4 alphabetical letters
 * - Must exist in the common 4-letter English dictionary
 * - Must change exactly 1 letter from currentWord
 * - No pre-locked letters restrict branching paths or backtracking from wrong turns
 */
export function validateWordStep(
  currentWord: string,
  nextWord: string,
  targetWord: string = 'FIRE'
): ServerMoveValidation {
  const current = (currentWord || '').toUpperCase().trim();
  const next = (nextWord || '').toUpperCase().trim();
  const target = (targetWord || 'FIRE').toUpperCase().trim();

  if (!/^[A-Z]{4}$/.test(next)) {
    return { valid: false, error: 'Please enter a valid 4-letter English word.', isSolved: false };
  }

  if (next === current) {
    return {
      valid: false,
      error: 'Enter a different 4-letter word by changing one letter.',
      isSolved: false,
    };
  }

  if (!COMMON_FOUR_LETTER_WORDS.has(next)) {
    return {
      valid: false,
      error: `"${next}" is not in our dictionary of common four-letter words.`,
      isSolved: false,
    };
  }

  let diffs = 0;
  for (let i = 0; i < 4; i++) {
    if (current[i] !== next[i]) diffs++;
  }

  if (diffs !== 1) {
    return {
      valid: false,
      error: `Change exactly one letter per step. You changed ${diffs} letters.`,
      isSolved: false,
    };
  }

  return {
    valid: true,
    isSolved: next === target,
  };
}

/**
 * Returns ONLY the single next word along a valid shortest path from currentWord to targetWord.
 * Never reveals the full chain.
 */
export function getNextSingleHintWord(
  currentWord: string,
  targetWord: string = 'FIRE'
): string | null {
  const path = findShortestPath(currentWord, targetWord);
  if (!path || path.length < 2) {
    return null;
  }
  return path[1];
}

/**
 * Verified fallback puzzle metadata (no solutions stored here).
 * Every starting word shares zero letter positions with FIRE and has a verified 5-8 step chain.
 */
export const fallbackPublicPuzzles: GamePuzzle[] = [
  { id: 'local-clay', puzzle_date: '2026-12-22', starting_word: 'CLAY', target_word: 'FIRE', difficulty: 'challenging', min_steps: 8 },
  { id: 'local-ship', puzzle_date: '2026-12-23', starting_word: 'SHIP', target_word: 'FIRE', difficulty: 'challenging', min_steps: 7 },
  { id: 'local-star', puzzle_date: '2026-12-24', starting_word: 'STAR', target_word: 'FIRE', difficulty: 'challenging', min_steps: 7 },
  { id: 'local-swim', puzzle_date: '2026-12-25', starting_word: 'SWIM', target_word: 'FIRE', difficulty: 'challenging', min_steps: 8 },
  { id: 'local-crab', puzzle_date: '2026-12-26', starting_word: 'CRAB', target_word: 'FIRE', difficulty: 'challenging', min_steps: 8 },
  { id: 'local-glow', puzzle_date: '2026-12-27', starting_word: 'GLOW', target_word: 'FIRE', difficulty: 'moderate', min_steps: 7 },
  { id: 'local-soul', puzzle_date: '2026-12-28', starting_word: 'SOUL', target_word: 'FIRE', difficulty: 'moderate', min_steps: 6 },
  { id: 'local-snow', puzzle_date: '2026-12-29', starting_word: 'SNOW', target_word: 'FIRE', difficulty: 'moderate', min_steps: 6 },
  { id: 'local-play', puzzle_date: '2026-12-30', starting_word: 'PLAY', target_word: 'FIRE', difficulty: 'moderate', min_steps: 7 },
  { id: 'local-drag', puzzle_date: '2026-12-31', starting_word: 'DRAG', target_word: 'FIRE', difficulty: 'challenging', min_steps: 8 },
  { id: 'local-book', puzzle_date: '2027-01-01', starting_word: 'BOOK', target_word: 'FIRE', difficulty: 'moderate', min_steps: 5 },
  { id: 'local-seed', puzzle_date: '2027-01-02', starting_word: 'SEED', target_word: 'FIRE', difficulty: 'moderate', min_steps: 5 },
];
