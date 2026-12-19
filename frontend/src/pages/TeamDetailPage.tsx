import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Globe,
  MapPin,
  Search,
  Shield,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { getTeamBySlug } from '@/data/teams';
import { getPlayersByTeam, toPlayerSlug } from '@/data/players';
import { getSquadByTeamCode } from '@/data/squads';
import { useAllMatches } from '@/hooks/useAllMatches';
import type { NationalityFilter, PlayerRole } from '@/types';
import { TeamLogo } from '@/components/common/TeamLogo';
import { getTeamStadiumImage } from '@/assets/stadiums';
import { PlayerAvatar } from '@/components/common/PlayerAvatar';
import { PlayerCard } from '@/components/Players/PlayersSection';
import { MatchCard } from '@/components/Matches/MatchesSection';

const ROLE_FILTERS: Array<'All' | PlayerRole> = [
  'All',
  'Batter',
  'Wicketkeeper-Batter',
  'All-Rounder',
  'Bowler',
];

const ROLE_SHORT: Record<PlayerRole, string> = {
  Batter: 'BAT',
  'Wicketkeeper-Batter': 'WK',
  'All-Rounder': 'AR',
  Bowler: 'BOWL',
};

export const TeamDetailPage: React.FC = () => {
  const { teamSlug } = useParams<{ teamSlug: string }>();
  const team = teamSlug ? getTeamBySlug(teamSlug) : undefined;

  const [roleFilter, setRoleFilter] = useState<'All' | PlayerRole>('All');
  const [natFilter, setNatFilter] = useState<NationalityFilter>('All');
  const [squadQuery, setSquadQuery] = useState('');

  const { data: allMatches = [] } = useAllMatches();
  const fullSquad = useMemo(() => (team ? getSquadByTeamCode(team.code) : []), [team]);

  const filteredSquad = useMemo(() => {
    const q = squadQuery.trim().toLowerCase();
    return fullSquad.filter((member) => {
      const rOk = roleFilter === 'All' || member.role === roleFilter;
      const nOk = natFilter === 'All' || member.nationality === natFilter;
      const qOk = !q || member.name.toLowerCase().includes(q);
      return rOk && nOk && qOk;
    });
  }, [fullSquad, roleFilter, natFilter, squadQuery]);

  const squadCounts = useMemo(
    () => ({
      total: fullSquad.length,
      batters: fullSquad.filter((m) => m.role === 'Batter').length,
      wks: fullSquad.filter((m) => m.role === 'Wicketkeeper-Batter').length,
      allRounders: fullSquad.filter((m) => m.role === 'All-Rounder').length,
      bowlers: fullSquad.filter((m) => m.role === 'Bowler').length,
      overseas: fullSquad.filter((m) => m.nationality === 'Overseas').length,
    }),
    [fullSquad]
  );

  if (!team) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">Team Not Found</h1>
        <p className="mt-2 text-sm text-[#9CA3AF]">The requested franchise could not be located.</p>
        <Link
          to="/teams"
          className="mt-6 rounded-full bg-white px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14]"
        >
          Back to Teams
        </Link>
      </div>
    );
  }

  const featuredPlayers = getPlayersByTeam(team.code);
  const recentMatches = allMatches
    .filter(
      (m) =>
        m.teamA.code === team.code ||
        m.teamB.code === team.code ||
        (team.code === 'PBKS' && (m.teamA.code === 'KXIP' || m.teamB.code === 'KXIP')) ||
        (team.code === 'DC' && (m.teamA.code === 'DD' || m.teamB.code === 'DD'))
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-28">
      {/* Team Hero Banner with Real Home Ground Stadium Background */}
      <div className="keep-dark relative overflow-hidden border-b border-white/10 py-14 lg:py-20">
        <img
          src={getTeamStadiumImage(team.code)}
          alt={`${team.homeGround}, ${team.city}`}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 contrast-[1.08] saturate-[1.1]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(125deg, rgba(8,11,20,0.88) 0%, ${team.primaryColor}38 45%, rgba(8,11,20,0.88) 100%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-[#080B14]/65" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <Link
            to="/teams"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-black/35 px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:bg-black/55"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Teams
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <TeamLogo code={team.code} size="xl" className="h-32 w-32 p-4" />

            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3.5 py-1 font-grotesk text-xs font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                <Trophy className="h-3.5 w-3.5" />
                {team.totalChampionships}{' '}
                {team.totalChampionships === 1 ? 'Championship' : 'Championships'}
                {team.championshipYears.length > 0 && ` · ${team.championshipYears.join(', ')}`}
              </div>

              <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
                {team.name}
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90">
                {team.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-white">
                <span className="inline-flex items-center gap-2 rounded-xl bg-black/35 px-4 py-2">
                  <UserCheck className="h-4 w-4 text-[#00D4FF]" />
                  Captain: {team.captain}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-black/35 px-4 py-2">
                  <Shield className="h-4 w-4 text-[#8B5CF6]" />
                  Head Coach: {team.headCoach}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-black/35 px-4 py-2">
                  <Building2 className="h-4 w-4 text-[#FBBF24]" />
                  {team.owner}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-black/35 px-4 py-2">
                  <MapPin className="h-4 w-4 text-[#00D4FF]" />
                  {team.homeGround}, {team.city}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1400px] space-y-16 px-4 sm:px-6 lg:px-10">
        {/* Franchise Statistics Strip */}
        <div>
          <h2 className="mb-5 font-display text-2xl font-extrabold uppercase text-white">
            Team Statistics (Demo Summary)
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'Matches', value: team.stats.matchesPlayed },
              { label: 'Wins', value: team.stats.wins },
              { label: 'Losses', value: team.stats.losses },
              { label: 'Win %', value: `${team.stats.winPercentage}%` },
              { label: 'Highest Score', value: team.stats.highestScore },
              { label: 'Titles', value: team.stats.titles },
            ].map((s) => (
              <div key={s.label} className="arena-card rounded-2xl p-5 text-center">
                <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  {s.label}
                </p>
                <p className="mt-1.5 font-display text-2xl font-extrabold text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Coaching Staff Section */}
        <div>
          <h2 className="mb-5 font-display text-2xl font-extrabold uppercase text-white">
            Coaching Staff
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { role: 'Head Coach', name: team.headCoach, accent: '#FBBF24' },
              { role: 'Batting Coach', name: team.battingCoach, accent: '#00D4FF' },
              { role: 'Bowling Coach', name: team.bowlingCoach, accent: '#8B5CF6' },
              { role: 'Fielding Coach', name: team.fieldingCoach, accent: '#34D399' },
            ].map((coach) => (
              <div
                key={coach.role}
                className="arena-card relative overflow-hidden rounded-2xl p-4 sm:p-5"
              >
                <span
                  className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl"
                  style={{ backgroundColor: `${coach.accent}33` }}
                />
                <p
                  className="font-grotesk text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.2em]"
                  style={{ color: coach.accent }}
                >
                  {coach.role}
                </p>
                <p className="mt-1.5 font-display text-sm font-extrabold leading-snug text-white sm:mt-2 sm:text-xl">
                  {coach.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FULL SQUAD SECTION */}
        <div>
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2 font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#00D4FF]">
                <Users className="h-3.5 w-3.5" />
                Complete 2026 Roster
              </div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
                Full Squad ({squadCounts.total} Players)
              </h2>
              <p className="mt-1 text-xs text-[#9CA3AF] sm:text-sm">
                {squadCounts.batters} Batters · {squadCounts.wks} Wicketkeepers ·{' '}
                {squadCounts.allRounders} All-Rounders · {squadCounts.bowlers} Bowlers ·{' '}
                {squadCounts.overseas} Overseas
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#111827] px-4 py-2 lg:w-72">
              <Search className="h-4 w-4 text-[#00D4FF]" />
              <input
                type="text"
                value={squadQuery}
                onChange={(e) => setSquadQuery(e.target.value)}
                placeholder={`Search ${team.code} squad...`}
                className="w-full bg-transparent text-sm text-white placeholder-[#9CA3AF] outline-none"
              />
            </div>
          </div>

          {/* Squad Filter Pills (Single-line horizontal scroll on mobile) */}
          <div className="no-scrollbar -mx-4 mb-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0">
            <div className="flex shrink-0 flex-nowrap gap-1.5 sm:flex-wrap">
              {ROLE_FILTERS.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-grotesk text-xs font-bold transition ${
                    roleFilter === role
                      ? 'text-[#080B14]'
                      : 'border border-white/10 bg-[#111827] text-[#9CA3AF] hover:text-white'
                  }`}
                  style={
                    roleFilter === role ? { backgroundColor: team.primaryColor } : undefined
                  }
                >
                  {role === 'Wicketkeeper-Batter' ? 'Wicketkeepers' : role === 'All' ? 'All Roles' : `${role}s`}
                </button>
              ))}
            </div>

            <div className="glass-pill inline-flex shrink-0 items-center gap-1 rounded-full p-1">
              {(['All', 'Indian', 'Overseas'] as const).map((nat) => (
                <button
                  key={nat}
                  type="button"
                  onClick={() => setNatFilter(nat)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-grotesk text-[11px] font-bold transition ${
                    natFilter === nat
                      ? 'bg-white/15 text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {nat}
                </button>
              ))}
            </div>
          </div>

          {/* Squad Grid */}
          {filteredSquad.length > 0 ? (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSquad.map((member) => {
                const content = (
                  <div
                    className="arena-card group relative flex items-center gap-3.5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      borderColor: member.isCaptain ? `${team.primaryColor}88` : undefined,
                    }}
                  >
                    {/* Real Player Face (official IPL headshot with graceful initials fallback) */}
                    <PlayerAvatar
                      name={member.name}
                      teamCode={team.code}
                      size="md"
                      className="transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate font-display text-sm font-bold text-white">
                          {member.name}
                        </p>
                        {member.isCaptain && (
                          <span
                            className="shrink-0 rounded px-1.5 py-0.5 font-grotesk text-[9px] font-extrabold uppercase text-[#080B14]"
                            style={{ backgroundColor: team.primaryColor }}
                          >
                            C
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                        <span className="rounded-md bg-white/8 px-2 py-0.5 font-grotesk font-bold uppercase tracking-[0.1em] text-[#CBD5E1]">
                          {ROLE_SHORT[member.role]}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-grotesk font-semibold ${
                            member.nationality === 'Overseas'
                              ? 'bg-[#00D4FF]/15 text-[#00D4FF]'
                              : 'bg-emerald-500/15 text-emerald-400'
                          }`}
                        >
                          {member.nationality === 'Overseas' && <Globe className="h-2.5 w-2.5" />}
                          {member.nationality}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition group-hover:text-[#00D4FF]" />
                  </div>
                );

                return (
                  <Link
                    key={member.name}
                    to={`/players/${member.playerSlug ?? toPlayerSlug(member.name)}`}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#111827]/60 p-8 text-center text-sm text-[#9CA3AF]">
              No squad members match those filters.
            </div>
          )}
        </div>

        {/* Featured Star Profiles */}
        {featuredPlayers.length > 0 && (
          <div>
            <h2 className="mb-5 font-display text-2xl font-extrabold uppercase text-white">
              Featured Star Profiles
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPlayers.map((p, idx) => (
                <PlayerCard key={p.id} player={p} index={idx} />
              ))}
            </div>
          </div>
        )}

        {/* Recent Matches */}
        <div>
          <h2 className="mb-5 font-display text-2xl font-extrabold uppercase text-white">
            Recent & Upcoming Matches
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {recentMatches.map((m, idx) => (
              <MatchCard key={m.id} match={m} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
