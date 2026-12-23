'use client';

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Flame,
  Trophy,
  HelpCircle,
  RotateCcw,
  AlertCircle,
  ArrowRight,
  Lightbulb,
  Shuffle,
  Undo2,
} from 'lucide-react';
import { GamePuzzle } from '@/types';

const MAX_HINTS = 3;

export default function WordLadderGame() {
  const [puzzle, setPuzzle] = useState<GamePuzzle | null>(null);
  const [roundNumber, setRoundNumber] = useState<number>(0);
  const [history, setHistory] = useState<string[]>([]);
  const [inputWord, setInputWord] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hintWord, setHintWord] = useState<string | null>(null);
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);
  const [loadingPuzzle, setLoadingPuzzle] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [fetchingHint, setFetchingHint] = useState<boolean>(false);

  const loadRound = async (excludeId?: string, nextRound = 0) => {
    setLoadingPuzzle(true);
    setErrorMsg(null);
    setHintWord(null);
    try {
      const params = new URLSearchParams();
      if (excludeId) params.set('exclude', excludeId);
      if (nextRound > 0) params.set('round', String(nextRound));

      const res = await fetch(`/api/game/puzzle?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json();
      if (data.puzzle) {
        const start = String(data.puzzle.starting_word).toUpperCase();
        setPuzzle(data.puzzle);
        setHistory([start]);
        setInputWord('');
        setHintsUsed(0);
        setIsWon(false);
      } else {
        setErrorMsg('Unable to load puzzle.');
      }
    } catch {
      setErrorMsg('Unable to load puzzle right now.');
    } finally {
      setLoadingPuzzle(false);
    }
  };

  useEffect(() => {
    loadRound();
  }, []);

  const currentWord = history[history.length - 1] || '';
  const targetWord = puzzle?.target_word || 'FIRE';

  const handleGuessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!puzzle || isWon || submitting) return;

    const guess = inputWord.toUpperCase().trim();
    if (guess.length !== 4) {
      setErrorMsg('Please enter a four-letter word.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/game/step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentWord,
          nextWord: guess,
          targetWord,
        }),
      });

      const data = await res.json();
      if (!data.valid) {
        setErrorMsg(data.error || 'Invalid move.');
        return;
      }

      setHistory((prev) => [...prev, guess]);
      setInputWord('');
      setHintWord(null);

      if (data.isSolved) {
        setIsWon(true);
        try {
          confetti({
            particleCount: 100,
            spread: 65,
            origin: { y: 0.6 },
            colors: ['#C9A227', '#E8731A', '#A62B1F'],
          });
        } catch {
          // Ignore confetti canvas errors
        }
      }
    } catch {
      setErrorMsg('Could not validate your word. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestHint = async () => {
    if (!puzzle || isWon || fetchingHint || hintsUsed >= MAX_HINTS) return;

    setFetchingHint(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/game/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          puzzleId: puzzle.id,
          currentWord,
          targetWord,
          hintsUsed,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Hint unavailable.');
        return;
      }

      setHintWord(data.nextWord);
      setHintsUsed(data.hintsUsed);
    } catch {
      setErrorMsg('Unable to fetch hint right now.');
    } finally {
      setFetchingHint(false);
    }
  };

  const handleStepBack = () => {
    if (history.length <= 1 || isWon) return;
    setHistory((prev) => prev.slice(0, -1));
    setErrorMsg(null);
    setHintWord(null);
  };

  const handleResetRound = () => {
    if (!puzzle) return;
    setHistory([puzzle.starting_word.toUpperCase()]);
    setInputWord('');
    setErrorMsg(null);
    setHintWord(null);
    setIsWon(false);
  };

  const handleNewRound = () => {
    const next = roundNumber + 1;
    setRoundNumber(next);
    loadRound(puzzle?.id, next);
  };

  if (loadingPuzzle || !puzzle) {
    return (
      <div className="max-w-3xl mx-auto p-12 rounded-3xl bg-heritage-beige-dark/50 border border-heritage-gold/40 text-center font-serif text-xl text-heritage-charcoal">
        Preparing word ladder puzzle...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-heritage-charcoal text-heritage-beige border border-heritage-gold/40 shadow-warm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-heritage-red flex items-center justify-center text-heritage-gold border border-heritage-gold/40">
            <Flame className="w-5 h-5 text-heritage-orange" aria-hidden="true" />
          </div>
          <div>
            <span className="font-display text-xs uppercase tracking-widest text-heritage-gold block">
              {puzzle.difficulty} Round | Par {puzzle.min_steps} Steps
            </span>
            <div className="font-serif text-xl font-medium text-heritage-beige flex items-center gap-2">
              <span>{puzzle.starting_word}</span>
              <ArrowRight className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
              <span className="text-heritage-gold">{targetWord}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRules(true)}
            className="px-3 py-1.5 rounded-lg bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-gold font-display text-xs uppercase tracking-wider flex items-center gap-1.5 border border-heritage-gold/35 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Rules</span>
          </button>

          <button
            type="button"
            onClick={handleRequestHint}
            disabled={isWon || hintsUsed >= MAX_HINTS || fetchingHint}
            className="px-3 py-1.5 rounded-lg bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-beige font-display text-xs uppercase tracking-wider flex items-center gap-1.5 border border-heritage-gold/35 disabled:opacity-45 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
            <span>Hint ({MAX_HINTS - hintsUsed} left)</span>
          </button>

          <button
            type="button"
            onClick={handleNewRound}
            className="px-3 py-1.5 rounded-lg bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>New Puzzle</span>
          </button>

          <button
            type="button"
            onClick={handleResetRound}
            aria-label="Restart current puzzle"
            className="p-2 rounded-lg bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-beige/80 hover:text-heritage-gold border border-heritage-gold/30 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Single-Word Hint Display */}
      {hintWord && (
        <div
          role="status"
          className="p-4 rounded-xl bg-heritage-beige-dark border border-heritage-gold flex items-center justify-between gap-3 text-sm text-heritage-charcoal"
        >
          <div className="flex items-center gap-2.5">
            <Lightbulb className="w-4 h-4 text-heritage-red shrink-0" aria-hidden="true" />
            <span>
              Next suggested step from <strong>{currentWord}</strong>: <strong className="font-mono text-base text-heritage-red">{hintWord}</strong>
            </span>
          </div>
          <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/70">
            1 word revealed
          </span>
        </div>
      )}

      {/* Main Play Surface */}
      <div className="p-6 sm:p-10 rounded-3xl bg-heritage-beige-dark/45 border-2 border-heritage-gold/45 shadow-warm-lg space-y-8">
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-4">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-charcoal/75">
              Chain Progress ({history.length - 1} {history.length - 1 === 1 ? 'step' : 'steps'})
            </span>
            {history.length > 1 && !isWon && (
              <button
                type="button"
                onClick={handleStepBack}
                className="inline-flex items-center gap-1 text-xs font-display uppercase tracking-wider text-heritage-red hover:text-heritage-red-dark"
              >
                <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Undo Last Step</span>
              </button>
            )}
          </div>

          <div className="flex flex-col items-center space-y-2.5">
            {history.map((word, stepIdx) => {
              const isStart = stepIdx === 0;
              const isCurrent = stepIdx === history.length - 1;
              const isSolvedWord = word === targetWord;

              return (
                <div key={`${word}-${stepIdx}`} className="flex flex-col items-center">
                  <div
                    className={`flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-2xl border transition-colors ${
                      isSolvedWord
                        ? 'bg-heritage-red/15 border-2 border-heritage-red'
                        : isCurrent
                        ? 'bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold'
                        : 'bg-heritage-beige border border-heritage-gold/40'
                    }`}
                  >
                    <span
                      className={`font-display text-[11px] uppercase tracking-wider w-14 text-center ${
                        isCurrent && !isSolvedWord ? 'text-heritage-gold' : 'text-heritage-charcoal/70'
                      }`}
                    >
                      {isStart ? 'Start' : isSolvedWord ? 'Goal' : `Step ${stepIdx}`}
                    </span>

                    <div className="flex gap-2">
                      {word.split('').map((char, charIdx) => {
                        const matchesTarget = char === targetWord[charIdx];
                        return (
                          <div
                            key={charIdx}
                            className={`w-11 h-12 sm:w-13 sm:h-14 rounded-xl flex items-center justify-center font-mono text-xl sm:text-2xl font-bold ${
                              isSolvedWord
                                ? 'bg-heritage-red text-heritage-beige'
                                : matchesTarget && !isStart
                                ? 'bg-heritage-gold text-heritage-charcoal'
                                : isCurrent
                                ? 'bg-heritage-overlay text-heritage-gold border border-heritage-gold/40'
                                : 'bg-heritage-beige-dark text-heritage-charcoal'
                            }`}
                          >
                            {char}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  {stepIdx < history.length - 1 && (
                    <div className="w-0.5 h-3 bg-heritage-gold/60 my-0.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Input Form or Victory Card */}
        {!isWon ? (
          <form onSubmit={handleGuessSubmit} className="space-y-4 max-w-md mx-auto">
            <div className="space-y-2 text-center">
              <label
                htmlFor="word-guess"
                className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block"
              >
                Enter next four-letter word (change 1 letter from {currentWord})
              </label>

              <div className="flex gap-2 justify-center">
                <input
                  id="word-guess"
                  type="text"
                  maxLength={4}
                  value={inputWord}
                  onChange={(e) => {
                    setInputWord(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''));
                    setErrorMsg(null);
                  }}
                  placeholder="WORD"
                  className="w-40 text-center font-mono text-2xl tracking-widest font-bold py-2.5 px-4 rounded-xl bg-heritage-beige border-2 border-heritage-charcoal/40 focus:border-heritage-orange focus:outline-none text-heritage-charcoal"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={inputWord.length !== 4 || submitting}
                  className="px-6 py-2.5 rounded-xl bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Checking...' : 'Submit'}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-heritage-red/10 border border-heritage-red text-heritage-red text-xs flex items-center justify-center gap-2 font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </form>
        ) : (
          <div className="p-7 sm:p-9 rounded-3xl bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-heritage-orange text-heritage-charcoal mx-auto flex items-center justify-center">
              <Trophy className="w-7 h-7" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <span className="font-display text-xs uppercase tracking-widest text-heritage-gold">
                Round Complete
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-heritage-beige">
                You Reached FIRE
              </h3>
              <p className="text-sm text-heritage-beige/85 font-sans">
                Solved in {history.length - 1} steps (shortest path par: {puzzle.min_steps} steps).
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-heritage-overlay border border-heritage-gold/30 text-xs text-heritage-beige/85 max-w-lg mx-auto text-left leading-relaxed font-sans">
              <strong className="text-heritage-gold font-display uppercase tracking-wider block mb-1">
                Symbolism of Atash (Fire)
              </strong>
              In Zoroastrian tradition, consecrated fire symbolises divine truth (Asha), clarity of conscience, and inner spiritual warmth.
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleNewRound}
                className="px-6 py-2.5 rounded-full bg-heritage-orange hover:bg-heritage-orange-hover text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider transition-colors"
              >
                Play Another Puzzle
              </button>
              <button
                type="button"
                onClick={handleResetRound}
                className="px-5 py-2.5 rounded-full bg-heritage-overlay hover:bg-heritage-charcoal text-heritage-gold border border-heritage-gold/40 font-display text-xs uppercase tracking-wider transition-colors"
              >
                Replay This Word
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Rules Modal */}
      {showRules && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-rules-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-heritage-charcoal/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg bg-heritage-beige border-2 border-heritage-gold rounded-3xl p-6 sm:p-8 text-heritage-charcoal shadow-warm-lg space-y-5">
            <div className="flex items-center justify-between border-b border-heritage-beige-dark pb-3">
              <h3 id="game-rules-title" className="font-serif text-2xl font-medium text-heritage-charcoal">
                Word Ladder Rules
              </h3>
              <button
                type="button"
                onClick={() => setShowRules(false)}
                className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/70 hover:text-heritage-red px-2 py-1"
              >
                Close
              </button>
            </div>
            <div className="space-y-3 text-sm text-heritage-charcoal/85 font-sans leading-relaxed">
              <p>
                Transform the starting four-letter word into <strong>FIRE</strong> one step at a time.
              </p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Each guess must be a valid common four-letter English word.</li>
                <li>Change <strong>exactly one letter</strong> from your previous word.</li>
                <li>Multiple paths exist; if you take a wrong turn, use <strong>Undo Last Step</strong> or change any letter to find another route.</li>
                <li>You have up to <strong>3 hints per round</strong>; each hint reveals only the next single word toward FIRE.</li>
              </ol>
            </div>
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowRules(false)}
                className="px-6 py-2.5 rounded-full bg-heritage-red text-heritage-beige hover:bg-heritage-red-dark font-display text-xs uppercase tracking-wider transition-colors"
              >
                Back to Game
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
