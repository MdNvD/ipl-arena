import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';

export const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
    <div className="mx-auto max-w-[960px] space-y-8 px-4 sm:px-6 lg:px-10">
      <SectionHeading
        eyebrow="About"
        title="About IPL Arena"
        subtitle="An independent cricket platform built for following the Indian Premier League season by season."
      />

      <div className="arena-card space-y-4 rounded-[28px] p-7 text-sm leading-relaxed text-[#CBD5E1] sm:p-10 sm:text-base">
        <p>
          IPL Arena brings together all 10 active franchises, squad rosters, match scorecards from
          2008 through 2026, season leaderboards, videos, and league news in one fast, responsive
          hub.
        </p>
        <p>
          Championship histories (through IPL 2026), team captains, coaching staffs, home grounds,
          and match results are drawn from official league records. Selected comparative chart
          series are labeled directly on-screen where historical breakdowns are summarized for
          visual comparison.
        </p>
      </div>

      <div id="privacy" className="arena-card rounded-[24px] p-7">
        <h2 className="font-display text-2xl font-bold text-white">Privacy Policy</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          When you create an account, we store only your name, email address, securely hashed
          password (or OAuth provider ID), and session tokens required to keep you signed in. We
          never sell or share personal information with third parties, and you can sign out at any
          time to revoke your active session.
        </p>
      </div>

      <div id="terms" className="arena-card rounded-[24px] p-7">
        <h2 className="font-display text-2xl font-bold text-white">Terms & Conditions</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          IPL Arena is an independent fan platform and is not officially affiliated with the BCCI or
          the Indian Premier League. Official video highlights and press releases link directly to
          their original sources on iplt20.com.
        </p>
      </div>
    </div>
  </div>
);
