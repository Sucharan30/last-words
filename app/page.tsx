import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import IntroZoroastrianism from '@/components/home/IntroZoroastrianism';
import BeliefsCards from '@/components/home/BeliefsCards';
import JourneyPreview from '@/components/home/JourneyPreview';
import TraditionsCarousel from '@/components/home/TraditionsCarousel';
import CommunityStoriesSection from '@/components/home/CommunityStoriesSection';
import DailyGameSection from '@/components/home/DailyGameSection';
import ShareStoryCTA from '@/components/home/ShareStoryCTA';
import AboutCreatorSection from '@/components/home/AboutCreatorSection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero: Visual Storytelling & Future Animated Video Placement */}
      <HeroSection />

      {/* Section 3: What is Zoroastrianism? */}
      <IntroZoroastrianism />

      {/* Section 4: Explore the Beliefs */}
      <BeliefsCards />

      {/* Section 5: The Parsi Journey Preview */}
      <JourneyPreview />

      {/* Section 6: Customs and Traditions Carousel */}
      <TraditionsCarousel />

      {/* Section 7: Hear From Our Community Stories */}
      <CommunityStoriesSection />

      {/* Section 8: Daily Word Game Preview & Challenge */}
      <DailyGameSection />

      {/* Section 9: Share Your Story CTA */}
      <ShareStoryCTA />

      {/* Section 10: About the Creator & Student Mission */}
      <AboutCreatorSection />
    </div>
  );
}

