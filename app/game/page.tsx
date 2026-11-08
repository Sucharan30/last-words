import React from 'react';
import WordLadderGame from '@/components/game/WordLadderGame';
import { Flame, Sparkles, Trophy, Compass, HelpCircle } from 'lucide-react';

export const metadata = {
  title: 'Daily Word Ladder Game: The Path to FIRE | The Last Words',
  description: 'Test your vocabulary and cultural knowledge in this daily four-letter word ladder game reaching the sacred Zoroastrian symbol of FIRE.',
};

export default function GamePage() {
  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Flame className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Daily Interactive Challenge</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            The Path to FIRE
          </h1>

          <p className="text-base text-parsi-ivory/80 max-w-xl mx-auto font-sans leading-relaxed">
            Transform today&apos;s word into the sacred flame by changing one letter at a time. Beware: letters in the correct position lock into place!
          </p>
        </div>
      </section>

      {/* Game Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <WordLadderGame />
      </div>

    </div>
  );
}

