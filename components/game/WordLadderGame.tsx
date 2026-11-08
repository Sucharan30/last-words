'use client';

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Trophy, HelpCircle, RotateCcw, AlertCircle, CheckCircle2, Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { GamePuzzle } from '@/types';
import { validateMove, getDailyPuzzle } from '@/lib/data/puzzlesData';

interface WordLadderGameProps {
  puzzle?: GamePuzzle;
}

export default function WordLadderGame({ puzzle }: WordLadderGameProps) {
  const activePuzzle = puzzle || getDailyPuzzle();
  const targetWord = (activePuzzle.target_word || 'FIRE').toUpperCase();
  const startWord = (activePuzzle.starting_word || 'COLD').toUpperCase();

  const [history, setHistory] = useState<string[]>([startWord]);
  const [inputWord, setInputWord] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const currentWord = history[history.length - 1];

  // Calculate locked indices for the current word
  const getLockedIndices = (word: string): number[] => {
    const locked: number[] = [];
    for (let i = 0; i < 4; i++) {
      if (word[i] === targetWord[i]) {
        locked.push(i);
      }
    }
    return locked;
  };

  const currentLocked = getLockedIndices(currentWord);

  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const guess = inputWord.toUpperCase().trim();
    if (!guess) return;

    const validation = validateMove(currentWord, guess, targetWord);
    if (!validation.valid) {
      setErrorMsg(validation.error || 'Invalid move.');
      return;
    }

    const newHistory = [...history, guess];
    setHistory(newHistory);
    setInputWord('');

    if (guess === targetWord) {
      setIsWon(true);
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D8AA55', '#C66B35', '#25234A'],
        });
      } catch (err) {
        // Safe fallback if canvas is not ready
      }
    }
  };

  const handleReset = () => {
    setHistory([startWord]);
    setInputWord('');
    setErrorMsg(null);
    setIsWon(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Game Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-parsi-indigo text-parsi-ivory border border-parsi-gold/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-parsi-orange flex items-center justify-center text-white shadow-sm">
            <Flame className="w-6 h-6 fill-current text-parsi-gold" />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-parsi-gold font-semibold">
              Daily Challenge • {activePuzzle.puzzle_date}
            </span>
            <div className="font-serif text-lg font-bold text-white flex items-center gap-2">
              <span>{startWord}</span>
              <ArrowRight className="w-4 h-4 text-parsi-orange" />
              <span className="text-parsi-gold">{targetWord}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRules(true)}
            className="px-3.5 py-1.5 rounded-lg bg-parsi-indigo-deep hover:bg-parsi-indigo-light text-parsi-gold text-xs font-semibold flex items-center gap-1.5 border border-parsi-gold/30 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Rules</span>
          </button>

          <button
            onClick={() => setShowHint(!showHint)}
            className="px-3.5 py-1.5 rounded-lg bg-parsi-indigo-deep hover:bg-parsi-indigo-light text-parsi-gold-light text-xs font-semibold flex items-center gap-1.5 border border-parsi-gold/30 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5 text-parsi-gold" />
            <span>Hint</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-parsi-indigo-deep hover:bg-parsi-indigo-light text-parsi-ivory/70 hover:text-white border border-parsi-indigo-light transition-colors"
            title="Reset to starting word"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hint Alert if opened */}
      {showHint && activePuzzle.hint && (
        <div className="p-4 rounded-xl bg-parsi-beige/70 border border-parsi-gold/50 flex items-start gap-3 text-xs text-parsi-indigo">
          <Lightbulb className="w-4 h-4 text-parsi-orange shrink-0 mt-0.5" />
          <div>
            <strong className="font-serif text-sm block text-parsi-orange">Curator Hint:</strong>
            <p className="mt-0.5 font-sans leading-relaxed">{activePuzzle.hint}</p>
            <p className="text-[11px] text-parsi-indigo/60 mt-1">
              Minimum expected steps: {activePuzzle.min_steps || 4}
            </p>
          </div>
        </div>
      )}

      {/* Main Play Area */}
      <div className="p-6 sm:p-10 rounded-3xl bg-parsi-ivory border-2 border-parsi-beige-dark/50 shadow-warm-lg space-y-8">
        
        {/* Current State / Ladder History */}
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest text-parsi-indigo/60 font-semibold block text-center">
            Word Journey ({history.length - 1} {history.length - 1 === 1 ? 'step' : 'steps'} taken)
          </span>

          <div className="flex flex-col items-center space-y-3">
            {history.map((word, stepIdx) => {
              const isStart = stepIdx === 0;
              const isCurrent = stepIdx === history.length - 1;
              const isFire = word === targetWord;
              const stepLocked = getLockedIndices(word);

              return (
                <div key={stepIdx} className="flex flex-col items-center">
                  <div
                    className={`flex items-center gap-2 p-2 sm:p-3 rounded-2xl border transition-all ${
                      isFire
                        ? 'bg-parsi-orange/20 border-2 border-parsi-orange shadow-md'
                        : isCurrent
                        ? 'bg-parsi-indigo text-white border-2 border-parsi-gold shadow-md'
                        : 'bg-parsi-beige/40 text-parsi-indigo border-parsi-beige-dark/40'
                    }`}
                  >
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded text-parsi-indigo/60">
                      {isStart ? 'START' : isFire ? 'TARGET' : `STEP ${stepIdx}`}
                    </span>

                    <div className="flex gap-2">
                      {word.split('').map((char, charIdx) => {
                        const isCharLocked = stepLocked.includes(charIdx);
                        return (
                          <div
                            key={charIdx}
                            className={`w-11 h-12 sm:w-14 sm:h-14 rounded-xl flex flex-col items-center justify-center font-mono text-xl sm:text-2xl font-bold transition-all relative ${
                              isFire
                                ? 'bg-parsi-orange text-white'
                                : isCharLocked
                                ? 'bg-emerald-600 text-white shadow-sm'
                                : isCurrent
                                ? 'bg-parsi-indigo-light text-parsi-gold'
                                : 'bg-parsi-ivory text-parsi-indigo border border-parsi-beige-dark/50'
                            }`}
                          >
                            <span>{char}</span>
                            {isCharLocked && (
                              <span className="text-[9px] uppercase tracking-tighter text-emerald-200 -mt-1 font-sans">
                                locked
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {stepIdx < history.length - 1 && (
                    <div className="w-0.5 h-4 bg-parsi-gold/40 my-1" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Input Form (if not yet won) */}
        {!isWon ? (
          <form onSubmit={handleGuessSubmit} className="space-y-4 max-w-md mx-auto">
            <div className="space-y-2 text-center">
              <label
                htmlFor="word-guess"
                className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block"
              >
                Enter next 4-letter word (change 1 letter from &ldquo;{currentWord}&rdquo;)
              </label>

              {currentLocked.length > 0 && (
                <p className="text-xs text-emerald-700 bg-emerald-50 py-1 px-3 rounded-full border border-emerald-200 inline-block font-sans">
                  🔒 Locked letters ({currentLocked.map((i) => `"${targetWord[i]}" in pos ${i + 1}`).join(', ')}) cannot be altered!
                </p>
              )}

              <div className="flex gap-2 justify-center">
                <input
                  id="word-guess"
                  type="text"
                  maxLength={4}
                  value={inputWord}
                  onChange={(e) => {
                    setInputWord(e.target.value.toUpperCase());
                    setErrorMsg(null);
                  }}
                  placeholder="e.g. CORE"
                  className="w-44 text-center font-mono text-2xl tracking-widest font-bold py-2.5 px-4 rounded-xl bg-parsi-ivory border-2 border-parsi-indigo/40 focus:border-parsi-gold focus:outline-none shadow-inner"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={inputWord.length !== 4}
                  className="px-6 py-2.5 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                >
                  Submit
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </form>
        ) : (
          /* Victory Banner */
          <div className="p-8 rounded-3xl bg-gradient-to-br from-parsi-indigo-deep to-parsi-indigo text-parsi-ivory border-2 border-parsi-gold text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-parsi-orange text-white mx-auto flex items-center justify-center shadow-gold-glow">
              <Trophy className="w-8 h-8 text-parsi-gold" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-parsi-gold font-semibold">
                Puzzle Solved!
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                You Reached The Sacred Fire!
              </h3>
              <p className="text-sm text-parsi-ivory/80 font-sans">
                Completed in {history.length - 1} steps (Target par: {activePuzzle.min_steps || 5} steps).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-parsi-indigo/80 border border-parsi-gold/30 text-xs text-parsi-gold-light max-w-lg mx-auto text-left space-y-1.5 font-sans leading-relaxed">
              <strong className="text-parsi-gold block font-serif text-sm">Cultural Meaning of Fire (Atash):</strong>
              <p>
                In Zoroastrianism, Fire is the living emblem of divine truth (Asha) and righteous purity. By climbing through each word ladder, you symbolically journeyed toward the light that illuminates good thoughts, good words, and good deeds.
              </p>
            </div>

            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-full bg-parsi-gold text-parsi-indigo font-semibold text-xs uppercase tracking-wider hover:bg-parsi-gold-light transition-colors"
              >
                Play Again
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'The Last Words - Word Ladder',
                      text: `I reached FIRE in ${history.length - 1} steps on The Last Words daily puzzle! Can you solve it?`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(
                      `I reached FIRE in ${history.length - 1} steps on The Last Words daily puzzle! Check it out at ${window.location.href}`
                    );
                    alert('Result copied to clipboard!');
                  }
                }}
                className="px-5 py-2.5 rounded-full bg-parsi-orange text-parsi-ivory font-semibold text-xs uppercase tracking-wider hover:bg-parsi-orange-hover transition-colors"
              >
                Share Result
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Rules Modal */}
      {showRules && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-parsi-ivory border-2 border-parsi-gold rounded-3xl p-6 sm:p-8 text-parsi-indigo shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-parsi-beige pb-3">
              <h3 className="font-serif text-2xl font-bold text-parsi-indigo flex items-center gap-2">
                <Flame className="w-5 h-5 text-parsi-orange" />
                <span>Word Game Rules</span>
              </h3>
              <button
                onClick={() => setShowRules(false)}
                className="text-xs font-semibold uppercase text-parsi-indigo/60 hover:text-parsi-indigo px-2 py-1 rounded"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm text-parsi-indigo/80 font-sans leading-relaxed">
              <p>
                <strong>The Objective:</strong> Starting from today&apos;s 4-letter word (e.g. <em>{startWord}</em>), navigate step-by-step until you reach the target word: <strong>FIRE</strong>.
              </p>

              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-parsi-orange">1.</span>
                  <p>Each attempt must be a <strong>valid 4-letter English word</strong>.</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-parsi-orange">2.</span>
                  <p>You must change <strong>exactly one letter</strong> from the current word.</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-parsi-orange">3.</span>
                  <p>
                    <strong>The Sacred Lock Rule:</strong> If a letter in your word is already in the correct position matching <strong>FIRE</strong> (e.g., &apos;R&apos; in 3rd position, or &apos;E&apos; in 4th position), it becomes <strong>locked</strong>! You cannot change locked letters in any subsequent guess.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-parsi-orange">4.</span>
                  <p>Try to reach FIRE in the minimum number of steps to achieve a master score!</p>
                </div>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setShowRules(false)}
                className="px-6 py-2.5 rounded-full bg-parsi-indigo text-parsi-gold font-semibold text-xs uppercase tracking-wider hover:bg-parsi-indigo-light"
              >
                Ready to Play
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

