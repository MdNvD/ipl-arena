import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Calendar, Flag } from 'lucide-react';
import { getPlayerBySlug } from '@/data/players';
import { getRealPlayerStats } from '@/data/realPlayerStats';
import { getTeamByCode } from '@/data/teams';
import { getMediaAsset } from '@/assets/media';
import { getPlayerPhoto } from '@/data/playerPhotos';
import { TeamLogo } from '@/components/common/TeamLogo';

export const PlayerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const player = slug ? getPlayerBySlug(slug) : undefined;

  if (!player) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">Player Not Found</h1>
        <Link
          to="/players"
          className="mt-6 rounded-full bg-white px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14]"
        >
          All Players
        </Link>
      </div>
    );
  }

  const team = getTeamByCode(player.teamCode);
  const accent = team?.primaryColor ?? '#8B5CF6';
  const officialStats = getRealPlayerStats(player.name);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Link
          to="/players"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#00D4FF]/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Players
        </Link>

        <div className="arena-card overflow-hidden rounded-[32px]">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[26px] border border-white/12"
                style={{
                  background: `radial-gradient(circle at 50% 35%, ${accent}38 0%, #080B14 78%)`,
                }}
              >
                <img
                  src={getPlayerPhoto(player.name) ?? getMediaAsset(player.imageKey)}
                  alt={player.name}
                  className={`aspect-[3/4] w-full ${
                    getPlayerPhoto(player.name)
                      ? 'object-contain object-bottom pt-8'
                      : 'object-cover object-top'
                  }`}
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-25 mix-blend-screen"
                  style={{
                    background: `radial-gradient(circle at 75% 20%, ${accent} 0%, transparent 60%)`,
                  }}
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1 font-display text-sm font-extrabold text-white backdrop-blur-md">
                  {player.jerseyNumber > 0 ? `#${player.jerseyNumber}` : player.teamCode}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex items-center gap-3">
                <TeamLogo code={player.teamCode} size="md" />
                <div>
                  <Link
                    to={team ? `/teams/${team.slug}` : '/teams'}
                    className="font-grotesk text-xs font-bold uppercase tracking-[0.18em] text-[#00D4FF] hover:underline"
                  >
                    {player.teamName}
                  </Link>
                  <p className="text-xs text-[#9CA3AF]">{player.role}</p>
                </div>
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl">
                {player.name}
              </h1>

              <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#E5E7EB]">
                <span className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-2">
                  <Flag className="h-3.5 w-3.5 text-[#00D4FF]" />
                  {player.country} ({player.nationality})
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-2">
                  <Calendar className="h-3.5 w-3.5 text-[#FBBF24]" />
                  Born: {player.dateOfBirth}
                </span>
                <span className="rounded-xl bg-white/5 px-3.5 py-2">
                  Bat: {player.battingStyle}
                </span>
                <span className="rounded-xl bg-white/5 px-3.5 py-2">
                  Bowl: {player.bowlingStyle}
                </span>
              </div>

              {/* Career Stats Grid */}
              {player.stats.matches > 0 || player.stats.runs > 0 || player.stats.wickets > 0 ? (
                <>
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {[
                      { label: 'Matches', value: player.stats.matches > 0 ? player.stats.matches : '—' },
                      { label: 'Runs', value: player.stats.runs > 0 ? player.stats.runs.toLocaleString() : '—' },
                      { label: 'Wickets', value: player.stats.wickets > 0 ? player.stats.wickets : '—' },
                      { label: 'Average', value: player.stats.average > 0 ? player.stats.average : '—' },
                      { label: 'Strike Rate', value: player.stats.strikeRate > 0 ? player.stats.strikeRate : '—' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-2xl border border-white/8 bg-[#0B0F1A] p-4">
                        <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                          {stat.label}
                        </p>
                        <p className="mt-1 font-display text-2xl font-extrabold text-white">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {player.stats.matches > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
                        <span className="text-[#9CA3AF]">Highest Score: </span>
                        <span className="font-bold text-white">{player.stats.highestScore}</span>
                      </div>
                      <div className="rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
                        <span className="text-[#9CA3AF]">50s / 100s: </span>
                        <span className="font-bold text-white">
                          {player.stats.fifties} / {player.stats.hundreds}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
                        <span className="text-[#9CA3AF]">4s / 6s: </span>
                        <span className="font-bold text-white">
                          {player.stats.fours} / {player.stats.sixes}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
                        <span className="text-[#9CA3AF]">Best Bowling: </span>
                        <span className="font-bold text-white">{player.stats.bestBowling ?? '—'}</span>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0F1A] p-5 text-sm text-[#CBD5E1]">
                  Live match-by-match IPL statistics are not fabricated for this roster entry. View
                  official career records directly on{' '}
                  <a
                    href={officialStats?.iplt20Url ?? `https://www.iplt20.com/players/${player.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#00D4FF] underline underline-offset-4 hover:text-white"
                  >
                    iplt20.com official profile
                  </a>
                  .
                </div>
              )}

              {officialStats?.iplt20Url && (
                <div className="mt-4">
                  <a
                    href={officialStats.iplt20Url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#00D4FF] underline decoration-[#00D4FF]/40 underline-offset-4 hover:text-white"
                  >
                    Verified from official iplt20.com player stats
                  </a>
                </div>
              )}

              {/* Career Highlights */}
              <div className="mt-8">
                <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Award className="h-4 w-4 text-[#FBBF24]" />
                  Career Highlights
                </h2>
                <ul className="space-y-2 text-sm text-[#CBD5E1]">
                  {player.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-white/4 px-4 py-2.5"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
