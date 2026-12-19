import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AVAILABLE_SEASONS } from '@/data/matches';
import { useAllMatches } from '@/hooks/useAllMatches';
import { TEAMS } from '@/data/teams';
import type { MatchStatus } from '@/types';
import { MatchCard } from '@/components/Matches/MatchesSection';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CompactSelect } from '@/components/common/CompactSelect';
import { MatchCardSkeleton } from '@/components/common/Skeleton';

const PAGE_SIZE = 24;

export const MatchesPage: React.FC = () => {
  const {
    data: allMatches = [],
    isLoading,
    isFetching,
    isPlaceholderData,
  } = useAllMatches();
  const showSkeleton = isLoading || (isFetching && isPlaceholderData);
  const [season, setSeason] = useState<'ALL' | number>('ALL');
  const [team, setTeam] = useState<string>('ALL');
  const [status, setStatus] = useState<'ALL' | MatchStatus>('ALL');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    if (season === 2027) return [];
    const q = query.trim().toLowerCase();
    return allMatches.filter((m) => {
      const sOk = season === 'ALL' || m.season === season;
      const tOk =
        team === 'ALL' ||
        m.teamA.code === team ||
        m.teamB.code === team ||
        (team === 'PBKS' && (m.teamA.code === 'KXIP' || m.teamB.code === 'KXIP')) ||
        (team === 'DC' && (m.teamA.code === 'DD' || m.teamB.code === 'DD'));
      const stOk = status === 'ALL' || m.status === status;
      const qOk =
        !q ||
        m.teamA.name.toLowerCase().includes(q) ||
        m.teamB.name.toLowerCase().includes(q) ||
        m.venue.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        String(m.season).includes(q);
      return sOk && tOk && stOk && qOk;
    });
  }, [allMatches, season, team, status, query]);

  const visibleMatches = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetPaging = () => setVisibleCount(PAGE_SIZE);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={`2008–2026 Official Archive · ${allMatches.length.toLocaleString()} Matches`}
          title="Matches"
          subtitle="Complete match archive across every completed IPL season from 2008 to 2026. IPL 2027 fixtures are not announced yet."
        />

        {/* Filter Bar (2x2 on mobile: Search + Seasons, Teams + Statuses) */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 rounded-3xl border border-white/10 bg-[#111827] p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">
          <div className="flex min-w-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#080B14] px-3 py-2.5 sm:gap-2 sm:px-3.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#00D4FF] sm:h-4 sm:w-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPaging();
              }}
              placeholder="Search..."
              aria-label="Search team, stadium, or year"
              className="w-full min-w-0 bg-transparent text-xs text-white placeholder-[#9CA3AF] outline-none sm:text-sm"
            />
          </div>

          <CompactSelect
            ariaLabel="Filter by season"
            align="right"
            value={String(season)}
            onChange={(val) => {
              setSeason(val === 'ALL' ? 'ALL' : Number(val));
              resetPaging();
            }}
            options={[
              {
                value: 'ALL',
                label: `All Seasons (${allMatches.length.toLocaleString()})`,
                shortLabel: 'All Seasons',
              },
              ...AVAILABLE_SEASONS.map((y) => ({
                value: String(y),
                label: y === 2027 ? 'Season 2027 (TBA)' : `Season ${y}`,
                shortLabel: y === 2027 ? '2027 (TBA)' : String(y),
              })),
            ]}
          />

          <CompactSelect
            ariaLabel="Filter by team"
            align="left"
            value={team}
            onChange={(val) => {
              setTeam(val);
              resetPaging();
            }}
            options={[
              { value: 'ALL', label: 'All Teams', shortLabel: 'All Teams' },
              ...TEAMS.map((t) => ({
                value: t.code,
                label: t.name,
                shortLabel: t.code,
              })),
            ]}
          />

          <CompactSelect
            ariaLabel="Filter by match status"
            align="right"
            value={status}
            onChange={(val) => {
              setStatus(val as 'ALL' | MatchStatus);
              resetPaging();
            }}
            options={[
              { value: 'ALL', label: 'All Statuses', shortLabel: 'All Status' },
              { value: 'COMPLETED', label: 'Completed (2008–2026)', shortLabel: 'Completed' },
              { value: 'UPCOMING', label: 'Upcoming (2027 TBA)', shortLabel: 'Upcoming' },
            ]}
          />
        </div>

        <p className="mb-5 font-grotesk text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
          Showing <span className="font-bold text-white">{visibleMatches.length}</span> of{' '}
          <span className="font-bold text-white">{filtered.length.toLocaleString()}</span> matches
        </p>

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
        ) : visibleMatches.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {visibleMatches.map((m, idx) => (
                <MatchCard key={m.id} match={m} index={idx % 8} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="rounded-full border border-white/20 bg-white/5 px-8 py-3 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/15"
                >
                  Load More Matches ({(filtered.length - visibleCount).toLocaleString()} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#FBBF24]/30 bg-[#111827]/70 px-6 py-16 text-center">
            <p className="font-display text-2xl font-extrabold text-white">
              {season === 2027 || status === 'UPCOMING'
                ? 'IPL 2027 Matches Are Not Fixed Yet'
                : 'No matching results found'}
            </p>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              {season === 2027 || status === 'UPCOMING'
                ? 'The official 2027 schedule has not been announced following the Dec 16, 2026 mini-auction.'
                : 'Try adjusting your search or filter choices.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
