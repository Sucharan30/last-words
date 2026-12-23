import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import IntroZoroastrianism from '@/components/home/IntroZoroastrianism';
import BeliefsCards from '@/components/home/BeliefsCards';
import ParsiOriginSection from '@/components/home/ParsiOriginSection';
import JourneyPreview from '@/components/home/JourneyPreview';
import TraditionsCarousel from '@/components/home/TraditionsCarousel';
import CommunityStoriesSection from '@/components/home/CommunityStoriesSection';
import DailyGameSection from '@/components/home/DailyGameSection';
import ShareStoryCTA from '@/components/home/ShareStoryCTA';
import AboutCreatorSection from '@/components/home/AboutCreatorSection';
import { contentService } from '@/lib/services/contentService';
import { fallbackPublicPuzzles } from '@/lib/server/gameEngine';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { GamePuzzle } from '@/types';

export const dynamic = 'force-dynamic';

async function getFeaturedPuzzle(): Promise<GamePuzzle> {
  try {
    const supabase = createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('game_puzzles')
        .select('id, puzzle_date, starting_word, target_word, difficulty, min_steps')
        .eq('active', true)
        .order('puzzle_date', { ascending: true })
        .limit(1);

      if (!error && data && data.length > 0) {
        return {
          ...data[0],
          starting_word: String(data[0].starting_word).trim().toUpperCase(),
          target_word: String(data[0].target_word).trim().toUpperCase(),
        } as GamePuzzle;
      }
    }
  } catch (err) {
    console.error('Error fetching featured puzzle:', err);
  }
  return fallbackPublicPuzzles[0];
}

export default async function HomePage() {
  const [topicsResult, traditions, storiesResult, featuredPuzzle] = await Promise.all([
    contentService.getEducationalTopics(true),
    contentService.getTraditions(true),
    contentService.getStories({}, true),
    getFeaturedPuzzle(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Full-screen animated historical migration video / slot */}
      <HeroSection />

      {/* 2. Introduction: What is Zoroastrianism? */}
      <IntroZoroastrianism />

      {/* 3. Zoroastrian beliefs (linking to independent topic pages) */}
      <BeliefsCards topics={topicsResult.data} />

      {/* 4. Origin and meaning of the term Parsi + Journey preview */}
      <ParsiOriginSection />
      <JourneyPreview />

      {/* 5. Parsi customs and traditions */}
      <TraditionsCarousel traditions={traditions} />

      {/* 6. Stories and experiences from community members */}
      <CommunityStoriesSection stories={storiesResult.data} />

      {/* 7. Interactive word game */}
      <DailyGameSection puzzle={featuredPuzzle} />

      {/* 8. Share Your Story section */}
      <ShareStoryCTA />

      {/* 9. About the creator: Theia Ginwalla */}
      <AboutCreatorSection />
    </div>
  );
}
