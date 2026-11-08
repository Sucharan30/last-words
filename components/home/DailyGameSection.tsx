'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, Trophy, Sparkles, ArrowRight, Gamepad2 } from 'lucide-react';
import { getDailyPuzzle } from '@/lib/data/puzzlesData';

export default function DailyGameSection() {
  const todayPuzzle = getDailyPuzzle();

  return (
    <section className="py-20 lg:py-28 bg-parsi-ivory text-parsi-indigo border-b border-parsi-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Conceptual explanation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parsi-beige text-parsi-orange text-xs font-semibold uppercase tracking-widest">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Interactive Daily Challenge</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-parsi-indigo">
              Word Ladder: The Path to FIRE
            </h2>

            <p className="text-base sm:text-lg text-parsi-indigo/80 leading-relaxed font-sans">
              Engage your mind with our daily four-letter word puzzle. Inspired by the sacred Zoroastrian symbol of <strong>Atash (Fire)</strong>, your goal is to transform today&apos;s starting word into <strong>FIRE</strong> by changing exactly one letter at a time.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-parsi-gold/20 text-parsi-indigo flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-sm text-parsi-indigo/70">
                  Each step must change exactly <strong>one letter</strong> from the previous word to form a valid English word.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-parsi-gold/20 text-parsi-indigo flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-sm text-parsi-indigo/70">
                  Once a letter matches the correct position in <strong>FIRE</strong>, it locks into place for subsequent guesses.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-parsi-gold/20 text-parsi-indigo flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-sm text-parsi-indigo/70">
                  Reach the target in the minimum number of steps to illuminate the flame!
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/game"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-all shadow-md group"
              >
                <span>Play Today&apos;s Puzzle ({todayPuzzle.starting_word} → FIRE)</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Game Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl p-6 sm:p-8 bg-parsi-indigo-deep text-parsi-ivory border-2 border-parsi-gold/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-parsi-indigo-light pb-4 mb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-parsi-gold font-semibold">
                    Daily Puzzle
                  </span>
                  <div className="font-serif text-lg font-bold text-white">
                    {todayPuzzle.puzzle_date}
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-parsi-indigo text-parsi-gold text-xs font-semibold border border-parsi-gold/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-parsi-orange fill-current" />
                  <span>Target: FIRE</span>
                </div>
              </div>

              {/* Step Simulation Visual */}
              <div className="space-y-3 font-mono">
                {/* Starting Word Box */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-parsi-indigo/80 border border-parsi-indigo-light">
                  <span className="text-xs uppercase text-parsi-ivory/60">Start</span>
                  <div className="flex gap-1.5">
                    {todayPuzzle.starting_word.split('').map((char, i) => (
                      <span
                        key={i}
                        className="w-8 h-8 rounded-lg bg-parsi-indigo-light/80 border border-parsi-gold/40 flex items-center justify-center font-bold text-base text-parsi-gold"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Transition Dots */}
                <div className="flex justify-center py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold/50 mx-1" />
                  <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold/50 mx-1" />
                  <span className="w-1.5 h-1.5 rounded-full bg-parsi-gold/50 mx-1" />
                </div>

                {/* Target Word Box */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-parsi-orange/20 border-2 border-parsi-orange">
                  <span className="text-xs uppercase text-parsi-orange font-semibold">Goal</span>
                  <div className="flex gap-1.5">
                    {'FIRE'.split('').map((char, i) => (
                      <span
                        key={i}
                        className="w-8 h-8 rounded-lg bg-parsi-orange text-white flex items-center justify-center font-bold text-base shadow-sm"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Call to action inside preview */}
              <div className="mt-8 pt-4 border-t border-parsi-indigo-light flex items-center justify-between">
                <span className="text-xs text-parsi-gold-light">
                  Difficulty: <strong className="capitalize">{todayPuzzle.difficulty}</strong>
                </span>
                <Link
                  href="/game"
                  className="px-4 py-2 rounded-lg bg-parsi-gold hover:bg-parsi-gold-light text-parsi-indigo font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  Start Game
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

