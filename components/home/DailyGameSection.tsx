import React from 'react';
import Link from 'next/link';
import { Flame, ArrowRight, Gamepad2 } from 'lucide-react';
import { GamePuzzle } from '@/types';

export default function DailyGameSection({ puzzle }: { puzzle: GamePuzzle }) {
  return (
    <section className="py-20 lg:py-24 bg-heritage-beige text-heritage-charcoal border-b border-heritage-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-beige-dark text-heritage-red font-display text-xs uppercase tracking-widest">
              <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Word Ladder</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-heritage-charcoal">
              Word Game: The Path to FIRE
            </h2>

            <p className="text-base sm:text-lg text-heritage-charcoal/85 leading-relaxed font-sans">
              Challenge yourself with our four-letter word ladder. Inspired by the Zoroastrian symbol of consecrated light, transform a starting word into <strong>FIRE</strong> by changing exactly one letter at each step.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-heritage-gold/30 text-heritage-charcoal flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-sm text-heritage-charcoal/85">
                  Every step must form a valid common four-letter English word by altering exactly one letter.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-heritage-gold/30 text-heritage-charcoal flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-sm text-heritage-charcoal/85">
                  Explore alternative paths and backtrack freely if you take a wrong turn.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-heritage-gold/30 text-heritage-charcoal flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-sm text-heritage-charcoal/85">
                  Use up to three single-word hints per round whenever you need guidance toward the next step.
                </p>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/game"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors shadow-sm group"
              >
                <span>Play Word Ladder ({puzzle.starting_word} &rarr; FIRE)</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl p-6 sm:p-8 bg-heritage-charcoal text-heritage-beige border-2 border-heritage-gold/40 shadow-warm-lg">
              <div className="flex items-center justify-between border-b border-heritage-overlay pb-4 mb-6">
                <div>
                  <span className="font-display text-xs uppercase tracking-widest text-heritage-gold">
                    Featured Round
                  </span>
                  <div className="font-serif text-xl font-medium text-heritage-beige">
                    {puzzle.puzzle_date}
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-heritage-overlay text-heritage-gold font-display text-xs border border-heritage-gold/35 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
                  <span>Target: FIRE</span>
                </div>
              </div>

              <div className="space-y-4 font-mono">
                <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-overlay border border-heritage-gold/25">
                  <span className="text-xs uppercase text-heritage-beige/70">Start</span>
                  <div className="flex gap-1.5">
                    {puzzle.starting_word.split('').map((char, i) => (
                      <span
                        key={i}
                        className="w-9 h-10 rounded-lg bg-heritage-charcoal border border-heritage-gold/45 flex items-center justify-center font-bold text-base text-heritage-gold"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center gap-2 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-heritage-gold/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-heritage-gold/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-heritage-gold/60" />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-heritage-red/25 border-2 border-heritage-orange">
                  <span className="text-xs uppercase text-heritage-orange font-semibold">Goal</span>
                  <div className="flex gap-1.5">
                    {'FIRE'.split('').map((char, i) => (
                      <span
                        key={i}
                        className="w-9 h-10 rounded-lg bg-heritage-orange text-heritage-charcoal flex items-center justify-center font-bold text-base"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-heritage-overlay flex items-center justify-between">
                <span className="text-xs text-heritage-gold">
                  Target par: <strong className="capitalize">{puzzle.min_steps} steps</strong>
                </span>
                <Link
                  href="/game"
                  className="px-4 py-2 rounded-lg bg-heritage-gold hover:bg-heritage-gold-soft text-heritage-charcoal font-display font-medium text-xs uppercase tracking-wider transition-colors"
                >
                  Start Round
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
