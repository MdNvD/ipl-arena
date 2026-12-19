import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { AVAILABLE_SEASONS } from '@/data/matches';
import { formatCricketScore, useAllMatches } from '@/hooks/useAllMatches';
import type { Match } from '@/types';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TeamLogo } from '@/components/common/TeamLogo';
import { MatchCardSkeleton } from '@/components/common/Skeleton';
import { EASE_PREMIUM } from '@/animations/motion';

type MatchViewMode = 'ALL' | 'FIXTURES' | 'RESULTS';

const STATUS_BADGE: Record<Match['status'], { label: string; className: string; dot?: boolean }> = {
  LIVE: {
    label: 'LIVE',
    className: 'bg-red-500/18 text-red-400 border-red-500/40',
    dot: true,
  },
  UPCOMING: {
    label: 'UPCOMING',
    className: 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/35',
  },
  COMPLETED: {
    label: 'COMPLETED',
    className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35',
  },
};

export const MatchCard: React.FC<{ match: Match; index?: number }> = ({ match, index = 0 }) => {
  const badge = STATUS_BADGE[match.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: EASE_PREMIUM }}
    >
      <Link
        to={`/matches/${match.id}`}
        className="arena-card arena-card-hover group flex h-full flex-col justify-between rounded-[22px] p-5"
      >
        {/* Top Row: Stage + Status Badge */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="truncate font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
            M{match.matchNumber} · {match.stage}
          </span>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.12em] ${badge.className}`}
          >
            {badge.dot && (
              <span className="animate-live-dot h-1.5 w-1.5 rounded-full bg-red-500" />
            )}
            {badge.label}
          </span>
        </div>

        {/* Teams & Scores */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <TeamLogo code={match.teamA.code} size="sm" />
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">{match.teamA.code}</p>
                <p className="truncate text-[11px] text-[#9CA3AF]">{match.teamA.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-base font-extrabold text-white">
                {formatCricketScore(match.teamA.score)}
              </p>
              {match.teamA.overs && (
                <p className="text-[10px] text-[#9CA3AF]">({match.teamA.overs} ov)</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-px flex-1 bg-white/8" />
            <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.22em] text-[#8B5CF6]">
              VS
            </span>
            <span className="h-px flex-1 bg-white/8" />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <TeamLogo code={match.teamB.code} size="sm" />
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">{match.teamB.code}</p>
                <p className="truncate text-[11px] text-[#9CA3AF]">{match.teamB.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-base font-extrabold text-white">
                {formatCricketScore(match.teamB.score)}
              </p>
              {match.teamB.overs && match.teamB.overs !== '—' && (
                <p className="text-[10px] text-[#9CA3AF]">({match.teamB.overs} ov)</p>
              )}
            </div>
          </div>
        </div>

        {/* Result or Venue Footer */}
        <div className="mt-4 border-t border-white/8 pt-3.5">
          {match.result ? (
            <p className="mb-2 truncate text-xs font-semibold text-[#FBBF24]">{match.result}</p>
          ) : (
            <p className="mb-2 text-xs font-medium text-[#00D4FF]">Fixture scheduled</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#8B5CF6]" />
              {match.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#00D4FF]" />
              {match.time}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-1 truncate text-[11px] text-[#9CA3AF]">
            <MapPin className="h-3 w-3 shrink-0 text-[#9CA3AF]" />
            {match.venue}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export const MatchesSection: React.FC = () => {
  const [season, setSeason] = useState<'ALL' | number>('ALL');
  const [viewMode, setViewMode] = useState<MatchViewMode>('ALL');
  const {
    data: allMatches = [],
    isLoading,
    isFetching,
    isPlaceholderData,
  } = useAllMatches();
  const showSkeleton = isLoading || (isFetching && isPlaceholderData);

  const filteredMatches = useMemo(() => {
    if (season === 2027 || viewMode === 'FIXTURES') return [];
    const bySeason =
      season === 'ALL' ? allMatches : allMatches.filter((m) => m.season === season);
    const byMode =
      viewMode === 'RESULTS' ? bySeason.filter((m) => m.status === 'COMPLETED') : bySeason;
    return byMode.slice(0, 8);
  }, [allMatches, season, viewMode]);

  return (
    <section
      id="matches"
      className="relative border-t border-white/5 bg-[#0B0F1A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Heading + Sketch 2 pill filter bar (YEAR | FIXTURES / RESULTS) */}
        <SectionHeading
          eyebrow="2008–2026 Verified Results"
          title="Matches"
          subtitle="Verified IPL Finals & Playoffs from 2008 to 2026. IPL 2027 schedule has not been announced yet."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2 rounded-full glass-pill p-1.5">
              {/* Season Selector Dropdown (All + 2027 down to 2008) */}
              <select
                value={season}
                onChange={(e) =>
                  setSeason(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                }
                aria-label="Select match season"
                className="rounded-full bg-[#171F30] px-3.5 py-1.5 font-grotesk text-xs font-bold text-white outline-none"
              >
                <option value="ALL" className="bg-[#111827]">
                  All Seasons
                </option>
                {AVAILABLE_SEASONS.map((yr) => (
                  <option key={yr} value={yr} className="bg-[#111827]">
                    {yr === 2027 ? '2027 (TBA)' : yr}
                  </option>
                ))}
              </select>

              {/* Fixtures / Results Filter Pills */}
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'FIXTURES', label: '2027 Fixtures' },
                  { id: 'RESULTS', label: 'Results' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 font-grotesk text-xs font-bold transition ${
                    viewMode === tab.id
                      ? 'bg-[#00D4FF]/20 text-[#00D4FF] ring-1 ring-[#00D4FF]/45'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        />

        {/* Desktop 4x2 Grid (8 verified match cards), Tablet 2-col, Mobile 1-col */}
        {showSkeleton ? (
          <div
            aria-busy="true"
            aria-label="Loading matches"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <MatchCardSkeleton key={idx} />
            ))}
          </div>
        ) : filteredMatches.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {filteredMatches.map((match, idx) => (
              <MatchCard key={match.id} match={match} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#FBBF24]/30 bg-[#111827]/70 px-6 py-14 text-center">
            <span className="inline-block rounded-full bg-[#FBBF24]/15 px-3.5 py-1 font-grotesk text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
              Schedule Pending
            </span>
            <p className="mt-3 font-display text-2xl font-extrabold text-white">
              IPL 2027 Matches Are Not Fixed Yet
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#9CA3AF]">
              The December 16, 2026 Goa mini-auction has concluded, and official fixtures for the
              2027 season have not been announced yet. Check back or browse verified 2008–2026
              results!
            </p>
            <button
              type="button"
              onClick={() => {
                setSeason('ALL');
                setViewMode('RESULTS');
              }}
              className="mt-5 rounded-full bg-white px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14] transition hover:scale-105"
            >
              Browse 2008–2026 Results
            </button>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            to="/matches"
            className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-8 py-3 font-grotesk text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#00D4FF]/70 hover:bg-[#00D4FF]/12"
          >
            View All Matches
          </Link>
        </div>
      </div>
    </section>
  );
};
