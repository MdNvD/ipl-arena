import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Search } from 'lucide-react';
import { ALL_PLAYERS } from '@/data/players';
import { TEAMS } from '@/data/teams';
import type { NationalityFilter, PlayerRole } from '@/types';
import { PlayerAvatar } from '@/components/common/PlayerAvatar';
import { TeamLogo } from '@/components/common/TeamLogo';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CompactSelect } from '@/components/common/CompactSelect';

export const PlayersPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState('ALL');
  const [role, setRole] = useState<'ALL' | PlayerRole>('ALL');
  const [nationality, setNationality] = useState<NationalityFilter>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PLAYERS.filter((p) => {
      const tOk = team === 'ALL' || p.teamCode === team;
      const rOk = role === 'ALL' || p.role === role;
      const nOk =
        nationality === 'All' ||
        (nationality === 'Indian' ? p.nationality === 'India' : p.nationality === 'Overseas');
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.teamName.toLowerCase().includes(q) ||
        p.teamCode.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q);
      return tOk && rOk && nOk && qOk;
    });
  }, [query, team, role, nationality]);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={`All 10 Squads · ${ALL_PLAYERS.length} Players`}
          title="Players"
          subtitle="Complete searchable player directory across every post–December 2026 IPL squad with verified real headshots and official IPL career highlights."
        />

        {/* Filters (2x2 on mobile: Search + All 10 Teams, All Roles + Indian & Overseas) */}
        <div className="mb-8 grid grid-cols-2 gap-2.5 rounded-3xl border border-white/10 bg-[#111827] p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">
          <div className="flex min-w-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#080B14] px-3 py-2.5 sm:gap-2 sm:px-3.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#00D4FF] sm:h-4 sm:w-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search any player or team"
              className="w-full min-w-0 bg-transparent text-xs text-white placeholder-[#9CA3AF] outline-none sm:text-sm"
            />
          </div>

          <CompactSelect
            ariaLabel="Filter by team"
            align="right"
            value={team}
            onChange={setTeam}
            options={[
              {
                value: 'ALL',
                label: `All Teams (${ALL_PLAYERS.length})`,
                shortLabel: 'All Teams',
              },
              ...TEAMS.map((t) => ({
                value: t.code,
                label: `${t.code} – ${t.name}`,
                shortLabel: t.code,
              })),
            ]}
          />

          <CompactSelect
            ariaLabel="Filter by role"
            align="left"
            value={role}
            onChange={(val) => setRole(val as 'ALL' | PlayerRole)}
            options={[
              { value: 'ALL', label: 'All Roles', shortLabel: 'All Roles' },
              { value: 'Batter', label: 'Batter', shortLabel: 'Batter' },
              { value: 'Wicketkeeper-Batter', label: 'Wicketkeeper-Batter', shortLabel: 'WK-Batter' },
              { value: 'All-Rounder', label: 'All-Rounder', shortLabel: 'All-Rounder' },
              { value: 'Bowler', label: 'Bowler', shortLabel: 'Bowler' },
            ]}
          />

          <CompactSelect
            ariaLabel="Filter by nationality"
            align="right"
            value={nationality}
            onChange={(val) => setNationality(val as NationalityFilter)}
            options={[
              { value: 'All', label: 'Indian & Overseas', shortLabel: 'IND & OVS' },
              { value: 'Indian', label: 'Indian Only', shortLabel: 'Indian' },
              { value: 'Overseas', label: 'Overseas Only', shortLabel: 'Overseas' },
            ]}
          />
        </div>

        <p className="mb-5 font-grotesk text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
          Showing <span className="font-bold text-white">{filtered.length}</span> of{' '}
          {ALL_PLAYERS.length} squad players
        </p>

        {/* Full Squad Cards Grid (2x2 on mobile, 3-col tablet, 4-col desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => {
            const hasStat = p.stats.matches > 0 || p.stats.runs > 0 || p.stats.wickets > 0;
            return (
              <Link
                key={`${p.teamCode}-${p.slug}`}
                to={`/players/${p.slug}`}
                className="arena-card arena-card-hover group flex flex-col gap-2.5 rounded-[20px] p-3 sm:flex-row sm:items-center sm:gap-3.5 sm:rounded-[22px] sm:p-4"
              >
                <div className="flex items-center justify-between gap-2 sm:block">
                  <PlayerAvatar
                    name={p.name}
                    teamCode={p.teamCode}
                    size="md"
                    className="h-12 w-12 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
                  />
                  <div className="sm:hidden">
                    <TeamLogo code={p.teamCode} size="xs" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-display text-sm font-bold text-white group-hover:text-[#00D4FF] sm:text-base">
                      {p.name}
                    </p>
                    <div className="hidden sm:block">
                      <TeamLogo code={p.teamCode} size="xs" />
                    </div>
                  </div>

                  <p className="mt-0.5 truncate text-[10px] font-medium text-[#CBD5E1] sm:text-[11px]">
                    {p.role}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-1 text-[9px] sm:gap-1.5 sm:text-[10px]">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-grotesk font-semibold sm:px-2 ${
                        p.nationality === 'Overseas'
                          ? 'bg-[#00D4FF]/15 text-[#00D4FF]'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      {p.nationality === 'Overseas' && <Globe className="h-2.5 w-2.5" />}
                      {p.nationality === 'India' ? 'IND' : 'OVS'}
                    </span>

                    {p.stats.matches > 0 && (
                      <span className="rounded-md bg-white/8 px-1.5 py-0.5 font-grotesk font-semibold text-[#E5E7EB] sm:px-2">
                        {p.stats.matches} M
                      </span>
                    )}

                    {hasStat && (
                      <span className="rounded-md bg-[#FBBF24]/15 px-1.5 py-0.5 font-grotesk font-bold text-[#FBBF24] sm:px-2">
                        {p.role === 'Bowler' || (p.stats.wickets > 0 && p.stats.runs === 0)
                          ? `${p.stats.wickets} W`
                          : `${p.stats.runs.toLocaleString()} R`}
                      </span>
                    )}
                  </div>
                </div>

                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-[#9CA3AF] opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D4FF] group-hover:opacity-100 sm:block" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
