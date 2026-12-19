import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';

export const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
    <div className="mx-auto max-w-[960px] space-y-8 px-4 sm:px-6 lg:px-10">
      <SectionHeading
        eyebrow="Portfolio Showcase"
        title="About IPL Arena"
        subtitle="An original, high-craft sports entertainment platform built to celebrate Indian Premier League cricket."
      />

      <div className="arena-card space-y-4 rounded-[28px] p-7 text-sm leading-relaxed text-[#CBD5E1] sm:p-10 sm:text-base">
        <p>
          IPL Arena is a personal full-stack portfolio project inspired by the energy, speed, and
          visual drama of modern T20 broadcasting. Its homepage preserves a custom 4-sketch layout
          architecture spanning navigation, cinematic hero, interactive expandable franchise cards,
          matches grid, Recharts analytics, players gallery, videos, news, and a 4-column footer.
        </p>
        <p>
          Championship histories (through IPL 2026), team captains, head coaches, home grounds, and
          2025/2026 Orange Cap & Purple Cap winners are verified. Simulated live badges, secondary
          chart series, and sample match scorecards are clearly labeled as demonstration data for
          portfolio presentation.
        </p>
      </div>

      <div id="privacy" className="arena-card rounded-[24px] p-7">
        <h2 className="font-display text-2xl font-bold text-white">Privacy Policy</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          IPL Arena does not collect, sell, or share personal user data. Search and filter states
          run locally in your browser.
        </p>
      </div>

      <div id="terms" className="arena-card rounded-[24px] p-7">
        <h2 className="font-display text-2xl font-bold text-white">Terms & Conditions</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          This project is created purely for educational and portfolio demonstration purposes and is
          not officially affiliated with the BCCI or the Indian Premier League. Video embeds use
          authorized demonstration streams.
        </p>
      </div>
    </div>
  </div>
);
