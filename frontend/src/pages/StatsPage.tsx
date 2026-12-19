import React from 'react';
import { StatisticsSection } from '@/components/Statistics/StatisticsSection';

export const StatsPage: React.FC = () => (
  <div className="min-h-screen bg-[#080B14] pt-16">
    <StatisticsSection expanded />
  </div>
);
