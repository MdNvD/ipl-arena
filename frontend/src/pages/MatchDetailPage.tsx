import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Calendar,
  Clock,
  Coins,
  MapPin,
  Shield,
  Users,
} from 'lucide-react';
import { formatCricketScore, useAllMatches } from '@/hooks/useAllMatches';
import { getTeamByCode } from '@/data/teams';
import { ALL_PLAYERS } from '@/data/players';
import { TeamLogo } from '@/components/common/TeamLogo';
import { PlayerAvatar } from '@/components/common/PlayerAvatar';
import { MatchDetailSkeleton, Skeleton } from '@/components/common/Skeleton';

interface DetailedInnings {
  label: string;
  teamName: string;
  teamCode: string;
  score: string;
  overs: string;
  runRate: string;
  extras: {
    total: number;
    wides: number;
    noBalls: number;
    legByes: number;
    byes: number;
  } | null;
  batting: Array<{
    player: string;
    role: string;
    dismissal: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
  }>;
  didNotBat: string[];
  bowling: Array<{
    player: string;
    overs: string;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
    wides: number;
    noBalls: number;
  }>;
  fallOfWickets: Array<{
    wicket: number;
    score: string;
    over: string;
    player: string;
  }>;
  playingXI: string[];
}

interface MatchDetailPayload {
  matchId: string;
  toss: string;
  resultString: string;
  venueLabel: string;
  dateString: string;
  matchNumberLabel: string;
  playerOfTheMatch: string;
  innings: DetailedInnings[];
}

export const MatchDetailPage: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const { data: allMatches = [] } = useAllMatches();
  const match = matchId ? allMatches.find((m) => m.id === matchId) : undefined;
  const [activeInnIdx, setActiveInnIdx] = useState<'ALL' | number>('ALL');

  const { data: detail, isLoading: detailLoading } = useQuery<MatchDetailPayload | null>({
    queryKey: ['match-detail', matchId],
    queryFn: async () => {
      if (!matchId) return null;
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 35000);
      try {
        // Same-origin /api works in local dev (Vite middleware) AND production (Vercel rewrite -> Render, zero CORS)
        const res = await fetch(`/api/match-detail/${matchId}`, { signal: controller.signal });
        if (!res.ok) return null;
        return (await res.json()) as MatchDetailPayload;
      } catch {
        return null;
      } finally {
        window.clearTimeout(timer);
      }
    },
    enabled: Boolean(matchId),
    staleTime: 1000 * 60 * 30,
    retry: 1,
  });

  if (!match && !detailLoading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">Match Not Found</h1>
        <Link
          to="/matches"
          className="mt-6 rounded-full bg-white px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14]"
        >
          Matches
        </Link>
      </div>
    );
  }

  const teamAInfo = match ? getTeamByCode(match.teamA.code) : undefined;
  const teamBInfo = match ? getTeamByCode(match.teamB.code) : undefined;
  const potm = detail?.playerOfTheMatch || match?.playerOfTheMatch;
  const tossText = detail?.toss || match?.toss;
  const resultText = detail?.resultString || match?.result;
  const inningsList = detail?.innings ?? [];
  const visibleInnings =
    activeInnIdx === 'ALL' ? inningsList : inningsList.filter((_, i) => i === activeInnIdx);

  const normalizeCode = (code?: string) => {
    const upper = (code ?? '').trim().toUpperCase();
    if (upper === 'KXIP') return 'PBKS';
    if (upper === 'DD') return 'DC';
    if (upper === 'GL') return 'GT';
    return upper;
  };

  const resolvePotmTeam = () => {
    if (!potm) return undefined;
    const norm = potm.trim().toLowerCase().replace(/\s+/g, ' ');
    const matchesName = (candidate: string) => {
      const c = candidate.trim().toLowerCase().replace(/\s+/g, ' ');
      return c === norm || c.includes(norm) || norm.includes(c);
    };

    for (let i = 0; i < inningsList.length; i += 1) {
      const inn = inningsList[i];
      const inBattingOrXI =
        inn.batting.some((b) => matchesName(b.player)) || inn.playingXI.some(matchesName);
      if (inBattingOrXI) {
        return getTeamByCode(normalizeCode(inn.teamCode));
      }
      const inBowling = inn.bowling.some((b) => matchesName(b.player));
      if (inBowling) {
        const oppInn = inningsList.find((_, idx) => idx !== i);
        if (oppInn) return getTeamByCode(normalizeCode(oppInn.teamCode));
      }
    }

    const fromDirectory = ALL_PLAYERS.find((p) => matchesName(p.name));
    if (fromDirectory) return getTeamByCode(normalizeCode(fromDirectory.teamCode));
    return undefined;
  };

  const potmTeam = resolvePotmTeam();
  const potmColor = potmTeam?.primaryColor ?? '#FBBF24';

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1260px] space-y-8 px-4 sm:px-6 lg:px-10">
        <Link
          to="/matches"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#00D4FF]/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Matches
        </Link>

        {/* 1. MATCH SUMMARY & RESULT HERO */}
        {match && (
          <div className="arena-card rounded-[30px] p-6 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#00D4FF]">
                IPL {match.season} · Match {match.matchNumber} · {match.stage}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3.5 py-1 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-400">
                {match.status}
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 md:grid-cols-3 md:gap-8">
              <div className="order-1 flex min-w-0 flex-col items-start text-left">
                <TeamLogo code={match.teamA.code} size="lg" />
                <h1 className="mt-2.5 font-display text-sm font-extrabold leading-tight text-white sm:text-xl md:mt-3 md:text-2xl">
                  {match.teamA.name}
                </h1>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#00D4FF] sm:text-3xl md:text-4xl">
                  {match.teamA.score ? formatCricketScore(match.teamA.score) : '—'}
                </p>
                {match.teamA.overs && (
                  <p className="text-[11px] text-[#9CA3AF] md:text-xs">Overs: {match.teamA.overs}</p>
                )}
              </div>

              <div className="order-2 flex flex-col items-center justify-center px-1 text-center">
                <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2.5 py-1 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#A78BFA] sm:px-3 sm:text-sm md:border-0 md:bg-transparent md:p-0 md:tracking-[0.28em] md:text-[#8B5CF6]">
                  VS
                </span>
                {resultText && (
                  <p className="mt-3 hidden rounded-2xl border border-[#FBBF24]/25 bg-[#FBBF24]/15 px-4 py-2.5 text-sm font-bold text-[#FBBF24] md:block">
                    {resultText}
                  </p>
                )}
              </div>

              <div className="order-3 flex min-w-0 flex-col items-end text-right">
                <TeamLogo code={match.teamB.code} size="lg" />
                <h2 className="mt-2.5 font-display text-sm font-extrabold leading-tight text-white sm:text-xl md:mt-3 md:text-2xl">
                  {match.teamB.name}
                </h2>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#00D4FF] sm:text-3xl md:text-4xl">
                  {match.teamB.score ? formatCricketScore(match.teamB.score) : '—'}
                </p>
                {match.teamB.overs && match.teamB.overs !== '—' && (
                  <p className="text-[11px] text-[#9CA3AF] md:text-xs">Overs: {match.teamB.overs}</p>
                )}
              </div>

              {resultText && (
                <p className="order-4 col-span-3 mt-2 rounded-2xl border border-[#FBBF24]/25 bg-[#FBBF24]/15 px-4 py-2.5 text-center text-sm font-bold text-[#FBBF24] md:hidden">
                  {resultText}
                </p>
              )}
            </div>

            {/* Venue, Date, Time & Player of the Match */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 text-xs text-[#CBD5E1]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#8B5CF6]" />
                {detail?.dateString || match.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#00D4FF]" />
                {match.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FBBF24]" />
                {detail?.venueLabel || `${match.venue}${match.city ? `, ${match.city}` : ''}`}
              </span>
              {potm && (
                <span
                  className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold text-white"
                  style={{
                    backgroundColor: `${potmColor}24`,
                    borderColor: `${potmColor}80`,
                    boxShadow: `0 0 24px -6px ${potmColor}88`,
                  }}
                >
                  <Award className="h-4 w-4 shrink-0" style={{ color: potmColor }} />
                  <span className="text-[#E5E7EB]">Player of the Match:</span>
                  <span style={{ color: potmColor }}>{potm}</span>
                  {potmTeam && (
                    <span
                      className="rounded-full px-2 py-0.5 font-grotesk text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#080B14]"
                      style={{ backgroundColor: potmColor }}
                    >
                      {potmTeam.code}
                    </span>
                  )}
                </span>
              )}
            </div>
          </div>
        )}

        {/* 2. TOSS INFORMATION & TEAM INFORMATION */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Toss Info */}
          <div className="arena-card rounded-[24px] p-6">
            <div className="mb-3 inline-flex items-center gap-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
              <Coins className="h-4 w-4" />
              Toss Information
            </div>
            {tossText ? (
              <p className="text-sm leading-relaxed text-[#E5E7EB]">{tossText}</p>
            ) : detailLoading ? (
              <div className="space-y-2 py-1">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-3/4" />
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-[#E5E7EB]">
                Toss information unavailable for this fixture.
              </p>
            )}
            {resultText && (
              <div className="mt-4 border-t border-white/8 pt-3">
                <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Match Result
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-400">{resultText}</p>
              </div>
            )}
          </div>

          {/* Team A & Team B Info Cards */}
          {[
            { team: match?.teamA, info: teamAInfo },
            { team: match?.teamB, info: teamBInfo },
          ].map(
            (item, i) =>
              item.team && (
                <div key={i} className="arena-card flex flex-col justify-between rounded-[24px] p-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.18em] text-[#00D4FF]">
                        <Shield className="h-3.5 w-3.5" />
                        Team Information
                      </span>
                      <TeamLogo code={item.team.code} size="xs" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-white">
                      {item.team.name}
                    </h3>
                    {item.info ? (
                      <div className="mt-2.5 space-y-1 text-xs text-[#CBD5E1]">
                        <p>
                          <span className="text-[#9CA3AF]">Captain:</span> {item.info.captain}
                        </p>
                        <p>
                          <span className="text-[#9CA3AF]">Head Coach:</span> {item.info.headCoach}
                        </p>
                        <p>
                          <span className="text-[#9CA3AF]">Home Ground:</span>{' '}
                          {item.info.homeGround}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-[#9CA3AF]">Legacy / Historical IPL franchise</p>
                    )}
                  </div>
                  {item.info && (
                    <Link
                      to={`/teams/${item.info.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] text-[#00D4FF] hover:text-white"
                    >
                      Explore {item.team.code}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )
          )}
        </div>

        {/* Loading Skeleton State for Official Scorecard */}
        {detailLoading && <MatchDetailSkeleton />}

        {/* 3. INNINGS SWITCHER */}
        {inningsList.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveInnIdx('ALL')}
              className={`rounded-full px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] transition ${
                activeInnIdx === 'ALL'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-[#080B14]'
                  : 'border border-white/12 bg-[#111827] text-[#9CA3AF] hover:text-white'
              }`}
            >
              Both Innings
            </button>
            {inningsList.map((inn, idx) => (
              <button
                key={inn.label}
                type="button"
                onClick={() => setActiveInnIdx(idx)}
                className={`rounded-full px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] transition ${
                  activeInnIdx === idx
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-[#080B14]'
                    : 'border border-white/12 bg-[#111827] text-[#9CA3AF] hover:text-white'
                }`}
              >
                {inn.teamCode || `Inn ${idx + 1}`} · {inn.score}
              </button>
            ))}
          </div>
        )}

        {/* 4. BATTING SCORECARD, BOWLING SCORECARD & FALL OF WICKETS */}
        {visibleInnings.map((inn) => (
          <div key={inn.label} className="arena-card space-y-8 rounded-[26px] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                {inn.teamCode && <TeamLogo code={inn.teamCode} size="sm" />}
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-white">{inn.label}</h2>
                  {inn.runRate && (
                    <p className="text-xs text-[#9CA3AF]">Run Rate: {inn.runRate}</p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-extrabold text-[#FBBF24]">{inn.score}</p>
                <p className="text-xs text-[#9CA3AF]">({inn.overs} ov)</p>
              </div>
            </div>

            {/* Batting Scorecard */}
            <div>
              <h3 className="mb-3 font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#00D4FF]">
                Batting Scorecard
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 font-grotesk text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                      <th className="py-2.5">Batter</th>
                      <th className="py-2.5">Dismissal</th>
                      <th className="py-2.5 text-right">R</th>
                      <th className="py-2.5 text-right">B</th>
                      <th className="py-2.5 text-right">4s</th>
                      <th className="py-2.5 text-right">6s</th>
                      <th className="py-2.5 text-right">SR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inn.batting.map((b) => (
                      <tr key={b.player} className="border-b border-white/5 text-[#E5E7EB]">
                        <td className="py-3 font-semibold text-white">{b.player}</td>
                        <td className="py-3 text-xs text-[#9CA3AF]">{b.dismissal}</td>
                        <td className="py-3 text-right font-display text-base font-extrabold text-[#FBBF24]">
                          {b.runs}
                        </td>
                        <td className="py-3 text-right">{b.balls}</td>
                        <td className="py-3 text-right">{b.fours}</td>
                        <td className="py-3 text-right">{b.sixes}</td>
                        <td className="py-3 text-right font-medium text-[#00D4FF]">
                          {b.strikeRate.toFixed(1)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {inn.extras && (
                <p className="mt-3 text-xs text-[#9CA3AF]">
                  <span className="font-semibold text-white">Extras:</span> {inn.extras.total} (wd{' '}
                  {inn.extras.wides}, nb {inn.extras.noBalls}, lb {inn.extras.legByes}, b{' '}
                  {inn.extras.byes})
                </p>
              )}
              {inn.didNotBat.length > 0 && (
                <p className="mt-1.5 text-xs text-[#9CA3AF]">
                  <span className="font-semibold text-white">Did Not Bat:</span>{' '}
                  {inn.didNotBat.join(', ')}
                </p>
              )}
            </div>

            {/* Fall of Wickets */}
            {inn.fallOfWickets.length > 0 && (
              <div>
                <h3 className="mb-3 font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#F87171]">
                  Fall of Wickets
                </h3>
                <div className="flex flex-wrap gap-2">
                  {inn.fallOfWickets.map((f) => (
                    <div
                      key={`${f.wicket}-${f.over}`}
                      className="rounded-xl border border-white/10 bg-[#0B0F1A] px-3 py-2 text-xs"
                    >
                      <span className="font-display font-extrabold text-[#F87171]">
                        {f.wicket}-{f.score}
                      </span>{' '}
                      <span className="font-medium text-white">{f.player}</span>{' '}
                      <span className="text-[#9CA3AF]">({f.over} ov)</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bowling Scorecard */}
            {inn.bowling.length > 0 && (
              <div>
                <h3 className="mb-3 font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#A78BFA]">
                  Bowling Scorecard
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 font-grotesk text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                        <th className="py-2.5">Bowler</th>
                        <th className="py-2.5 text-right">O</th>
                        <th className="py-2.5 text-right">M</th>
                        <th className="py-2.5 text-right">R</th>
                        <th className="py-2.5 text-right">W</th>
                        <th className="py-2.5 text-right">Econ</th>
                        <th className="py-2.5 text-right">WD</th>
                        <th className="py-2.5 text-right">NB</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inn.bowling.map((bw) => (
                        <tr key={bw.player} className="border-b border-white/5 text-[#E5E7EB]">
                          <td className="py-3 font-semibold text-white">{bw.player}</td>
                          <td className="py-3 text-right">{bw.overs}</td>
                          <td className="py-3 text-right">{bw.maidens}</td>
                          <td className="py-3 text-right">{bw.runs}</td>
                          <td className="py-3 text-right font-display text-base font-extrabold text-[#A78BFA]">
                            {bw.wickets}
                          </td>
                          <td className="py-3 text-right text-[#00D4FF]">
                            {bw.economy.toFixed(2)}
                          </td>
                          <td className="py-3 text-right text-xs text-[#9CA3AF]">{bw.wides}</td>
                          <td className="py-3 text-right text-xs text-[#9CA3AF]">{bw.noBalls}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* 5. PLAYING XI (BOTH TEAMS) */}
        {inningsList.some((inn) => inn.playingXI.length > 0) && (
          <div>
            <div className="mb-4 inline-flex items-center gap-2 font-grotesk text-xs font-bold uppercase tracking-[0.2em] text-[#00D4FF]">
              <Users className="h-4 w-4" />
              Playing XI
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {inningsList.map((inn) => (
                <div key={`${inn.label}-xi`} className="arena-card rounded-[24px] p-6">
                  <div className="mb-4 flex items-center gap-3">
                    {inn.teamCode && <TeamLogo code={inn.teamCode} size="xs" />}
                    <h3 className="font-display text-lg font-bold text-white">
                      {inn.teamName || inn.label} XI
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {inn.playingXI.map((playerName, idx) => (
                      <div
                        key={playerName}
                        className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-3 py-2 text-xs text-[#E5E7EB]"
                      >
                        <span className="w-4 font-grotesk text-[10px] font-bold text-[#00D4FF]">
                          {idx + 1}.
                        </span>
                        <PlayerAvatar
                          name={playerName}
                          teamCode={inn.teamCode || 'MI'}
                          size="xs"
                        />
                        <span className="truncate font-medium text-white">{playerName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
