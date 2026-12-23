import React from 'react';
import PageHeader from '@/components/ui/PageHeader';
import WordLadderGame from '@/components/game/WordLadderGame';

export const metadata = {
  title: 'Word Ladder Game: The Path to FIRE | The Last Words',
  description:
    'Play our interactive four-letter word ladder game and connect everyday words step by step to FIRE.',
};

export default function GamePage() {
  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Interactive Word Game"
        title="The Path to FIRE"
        description="Change one letter at a time using common four-letter English words until you reach FIRE. Explore alternative paths and use up to three single-word hints per round."
        backHref="/"
        backLabel="Back to Homepage"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <WordLadderGame />
      </div>
    </div>
  );
}
