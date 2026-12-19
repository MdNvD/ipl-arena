import React from 'react';
import { HeroSection } from '@/components/Hero/HeroSection';
import { TeamsSection } from '@/components/Teams/TeamsSection';
import { MatchesSection } from '@/components/Matches/MatchesSection';
import { StatisticsSection } from '@/components/Statistics/StatisticsSection';
import { PlayersSection } from '@/components/Players/PlayersSection';
import { VideosSection } from '@/components/Videos/VideosSection';
import { NewsSection } from '@/components/News/NewsSection';

/**
 * Homepage section order faithfully mirrors the 4 uploaded hand-drawn sketches:
 * 1. Navigation Bar (MainLayout)
 * 2. Hero Section (Sketch 1)
 * 3. IPL Teams Section (Sketch 1)
 * 4. Matches Section (Sketch 2)
 * 5. Statistics Section (Sketch 2)
 * 6. Players Section (Sketch 4)
 * 7. Trending Videos Section (Sketch 4)
 * 8. Trending News Section (Sketch 3)
 * 9. Footer (MainLayout, Sketch 3)
 */
export const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <TeamsSection />
    <MatchesSection />
    <StatisticsSection />
    <PlayersSection />
    <VideosSection />
    <NewsSection />
  </>
);
