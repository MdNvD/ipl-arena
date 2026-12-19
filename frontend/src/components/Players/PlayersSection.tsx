import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getFeaturedPlayers } from '@/data/players';
import { getTeamByCode } from '@/data/teams';
import { getMediaAsset } from '@/assets/media';
import { getPlayerPhoto } from '@/data/playerPhotos';
import type { Player } from '@/types';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TeamLogo } from '@/components/common/TeamLogo';
import { EASE_PREMIUM } from '@/animations/motion';

export const PlayerCard: React.FC<{ player: Player; index?: number }> = ({ player, index = 0 }) => {
  const team = getTeamByCode(player.teamCode);
  const accent = team?.primaryColor ?? '#8B5CF6';
  const realPhoto = getPlayerPhoto(player.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.35), ease: EASE_PREMIUM }}
    >
      <Link
        to={`/players/${player.slug}`}
        className="keep-dark group relative flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#111827] transition-all duration-500 hover:-translate-y-2"
        style={{
          boxShadow: '0 16px 40px -24px rgba(0,0,0,0.9)',
        }}
      >
        {/* Dynamic team-coloured hover border glow */}
        <span
          className="pointer-events-none absolute inset-0 z-20 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: `inset 0 0 0 1.5px ${accent}99, 0 24px 60px -18px ${accent}55`,
          }}
        />

        {/* Player Portrait Container */}
        <div
          className="relative aspect-[4/4.3] w-full overflow-hidden"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${accent}38 0%, #080B14 78%)`,
          }}
        >
          <img
            src={realPhoto ?? getMediaAsset(player.imageKey)}
            alt={player.name}
            loading="lazy"
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-108 ${
              realPhoto ? 'object-contain object-bottom pt-6' : 'object-cover object-top'
            }`}
          />

          {/* Subtle team colour duotone/rim wash */}
          <div
            className="pointer-events-none absolute inset-0 opacity-28 mix-blend-screen transition-opacity duration-500 group-hover:opacity-45"
            style={{
              background: `radial-gradient(circle at 80% 18%, ${accent}99 0%, transparent 58%)`,
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/25 to-transparent" />

          {/* Top Bar: Jersey # + Team Logo */}
          <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-display text-xs font-extrabold text-white backdrop-blur-md">
              {player.jerseyNumber > 0 ? `#${player.jerseyNumber}` : player.teamCode}
            </span>
            <TeamLogo code={player.teamCode} size="sm" />
          </div>

          {/* Bottom Content Overlay */}
          <div className="absolute inset-x-5 bottom-5 z-10">
            <span
              className="inline-block rounded-full px-2.5 py-0.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
              style={{
                backgroundColor: `${accent}26`,
                color: player.teamCode === 'CSK' ? '#FDE047' : '#FFFFFF',
                border: `1px solid ${accent}55`,
              }}
            >
              {player.role}
            </span>

            <div className="mt-2 flex items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-extrabold leading-tight text-white">
                  {player.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#CBD5E1]">{player.teamName}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#080B14]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {/* Hover-reveal mini career stats bar */}
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/12 pt-3 opacity-85 transition-all duration-300 group-hover:opacity-100">
              <div>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                  Matches
                </p>
                <p className="font-display text-sm font-bold text-white">{player.stats.matches}</p>
              </div>
              <div>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                  {player.role === 'Bowler' ? 'Wickets' : 'Runs'}
                </p>
                <p className="font-display text-sm font-bold" style={{ color: accent }}>
                  {player.role === 'Bowler' ? player.stats.wickets : player.stats.runs}
                </p>
              </div>
              <div>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                  {player.role === 'Bowler' ? 'Economy' : 'Strike Rate'}
                </p>
                <p className="font-display text-sm font-bold text-white">
                  {player.role === 'Bowler' ? player.stats.economy : player.stats.strikeRate}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const PlayersSection: React.FC = () => {
  const featuredPlayers = getFeaturedPlayers().slice(0, 6);

  return (
    <section
      id="players"
      className="relative border-t border-white/5 bg-[#0B0F1A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Sketch 4: PLAYERS heading + 3-col x 2-row grid (6 cards) */}
        <SectionHeading
          eyebrow="Icons & Match Winners"
          title="Players"
          subtitle="Explore legendary IPL stars shaping the league. Click any player card to inspect full career records."
          actionLabel="All Players"
          actionTo="/players"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlayers.map((player, idx) => (
            <PlayerCard key={player.id} player={player} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
