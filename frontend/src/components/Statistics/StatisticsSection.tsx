import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, Flame, Target, TrendingUp, Zap } from 'lucide-react';
import {
  ALL_STATS_SEASONS,
  getSeasonAchievements,
  getSeasonRunScorers,
  getSeasonWicketTakers,
  getTrendSeriesForSeason,
} from '@/data/stats';
import { TEAMS } from '@/data/teams';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TeamLogo } from '@/components/common/TeamLogo';
import { PlayerAvatar } from '@/components/common/PlayerAvatar';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { EASE_PREMIUM } from '@/animations/motion';
import { useTheme } from '@/context/ThemeContext';

const ACCENT_MAP = {
  gold: {
    text: 'text-[#FBBF24]',
    border: 'border-[#FBBF24]/30',
    glow: 'rgba(251, 191, 36, 0.16)',
    badge: 'bg-[#FBBF24]/15 text-[#FBBF24]',
  },
  purple: {
    text: 'text-[#A78BFA]',
    border: 'border-[#8B5CF6]/35',
    glow: 'rgba(139, 92, 246, 0.2)',
    badge: 'bg-[#8B5CF6]/20 text-[#C4B5FD]',
  },
  blue: {
    text: 'text-[#00D4FF]',
    border: 'border-[#00D4FF]/30',
    glow: 'rgba(0, 212, 255, 0.16)',
    badge: 'bg-[#00D4FF]/15 text-[#00D4FF]',
  },
};

const CATEGORY_ICON = {
  'Orange Cap': Award,
  'Purple Cap': Target,
  'Most Sixes': Flame,
  'Most Fours': TrendingUp,
  'Highest Strike Rate': Zap,
  'Best Bowling Figures': Target,
};

const tooltipStyle = {
  backgroundColor: '#111827',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '14px',
  color: '#FFFFFF',
  fontSize: '12px',
};

export const StatisticsSection: React.FC<{ expanded?: boolean }> = ({ expanded = false }) => {
  const [season, setSeason] = useState<number>(2026);
  const [teamFilter, setTeamFilter] = useState<string>('ALL');
  const { isLight } = useTheme();
  const chartTooltipStyle = useMemo(
    () =>
      isLight
        ? {
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(15,23,42,0.12)',
            borderRadius: '14px',
            color: '#0F172A',
            fontSize: '12px',
            boxShadow: '0 14px 30px -12px rgba(15,23,42,0.2)',
          }
        : tooltipStyle,
    [isLight]
  );
  const gridStroke = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)';
  const axisStroke = isLight ? '#475569' : '#9CA3AF';
  const labelStroke = isLight ? '#1E293B' : '#E5E7EB';
  const cursorFill = isLight ? 'rgba(15,23,42,0.04)' : 'rgba(255,255,255,0.04)';

  const achievementBlocks = useMemo(() => {
    return getSeasonAchievements(season).map((block) => ({
      ...block,
      entries: block.entries
        .filter((entry) => {
          return (
            teamFilter === 'ALL' ||
            entry.teamCode === teamFilter ||
            (teamFilter === 'PBKS' && entry.teamCode === 'KXIP') ||
            (teamFilter === 'DC' && entry.teamCode === 'DD')
          );
        })
        .slice(0, 5),
    }));
  }, [season, teamFilter]);

  const runScorers = useMemo(() => {
    return getSeasonRunScorers(season).filter((row) => {
      return (
        teamFilter === 'ALL' ||
        row.teamCode === teamFilter ||
        (teamFilter === 'PBKS' && row.teamCode === 'KXIP') ||
        (teamFilter === 'DC' && row.teamCode === 'DD')
      );
    });
  }, [season, teamFilter]);

  const wicketTakers = useMemo(() => {
    return getSeasonWicketTakers(season).filter((row) => {
      return (
        teamFilter === 'ALL' ||
        row.teamCode === teamFilter ||
        (teamFilter === 'PBKS' && row.teamCode === 'KXIP') ||
        (teamFilter === 'DC' && row.teamCode === 'DD')
      );
    });
  }, [season, teamFilter]);

  const winPctData = useMemo(
    () =>
      TEAMS.slice(0, 6).map((t) => ({
        name: t.code,
        value: t.stats.winPercentage,
        color: t.primaryColor,
      })),
    []
  );

  const teamCompareData = useMemo(
    () =>
      TEAMS.map((t) => ({
        code: t.code,
        titles: t.totalChampionships,
        winPct: t.stats.winPercentage,
        color: t.primaryColor,
      })),
    []
  );

  const trendData = useMemo(() => getTrendSeriesForSeason(season), [season]);

  return (
    <section
      id="stats"
      className="stadium-grid-bg relative border-t border-white/5 bg-[#080B14] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <SectionHeading
          eyebrow="Analytics Center · 2008–2026"
          title="Statistics"
          subtitle="All 19 IPL seasons from 2008 to 2026 with Top 5 rankings in every achievement. Orange & Purple Cap #1 winners are verified; secondary historical rows are labeled Demo Rankings."
          actionLabel={!expanded ? 'Full Stats Hub' : undefined}
          actionTo={!expanded ? '/stats' : undefined}
        />

        {/* Three Filter Pills Row matching Sketch 2 */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {/* Season Pill (ALL 19 seasons: 2026 down to 2008) */}
          <label className="glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs">
            <span className="font-grotesk font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Season
            </span>
            <select
              value={season}
              onChange={(e) => setSeason(Number(e.target.value))}
              className="bg-transparent font-grotesk font-bold text-white outline-none"
            >
              {ALL_STATS_SEASONS.map((yr) => (
                <option key={yr} value={yr} className="bg-[#111827]">
                  {yr}
                </option>
              ))}
            </select>
          </label>

          {/* Teams Pill */}
          <label className="glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs">
            <span className="font-grotesk font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Teams
            </span>
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="bg-transparent font-grotesk font-bold text-white outline-none"
            >
              <option value="ALL" className="bg-[#111827]">
                All 10 Teams
              </option>
              {TEAMS.map((t) => (
                <option key={t.id} value={t.code} className="bg-[#111827]">
                  {t.code} – {t.shortName}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* 6 Achievement Cards — EACH showing TOP 5 Leaderboard */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {achievementBlocks.map((block, idx) => {
            const accent = ACCENT_MAP[block.accent];
            const Icon = CATEGORY_ICON[block.category];
            const leader = block.entries[0];
            const runnersUp = block.entries.slice(1, 5);

            return (
              <motion.div
                key={`${season}-${block.category}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.04, ease: EASE_PREMIUM }}
                className={`arena-card relative flex flex-col overflow-hidden rounded-[24px] p-5 ${accent.border}`}
                style={{ boxShadow: `0 18px 44px -26px ${accent.glow}` }}
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl"
                  style={{ backgroundColor: accent.glow }}
                />

                {/* Category Pill Header */}
                <div className="relative mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] ${accent.badge}`}
                  >
                    <Icon className="h-3 w-3" />
                    {block.category}
                  </span>
                  <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                    Top 5 · {season}
                  </span>
                </div>

                {leader ? (
                  <>
                    {/* #1 Featured Leader */}
                    <div className="relative flex items-center gap-3.5 pb-4">
                      <div className="relative shrink-0">
                        <PlayerAvatar
                          name={leader.playerName}
                          teamCode={leader.teamCode}
                          size="lg"
                        />
                        <span className="absolute left-1 top-1 rounded bg-black/80 px-1.5 py-0.5 font-grotesk text-[9px] font-extrabold text-[#FBBF24]">
                          #{leader.rank}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          {leader.playerSlug ? (
                            <Link
                              to={`/players/${leader.playerSlug}`}
                              className="truncate font-display text-lg font-extrabold text-white hover:text-[#00D4FF]"
                            >
                              {leader.playerName}
                            </Link>
                          ) : (
                            <h3 className="truncate font-display text-lg font-extrabold text-white">
                              {leader.playerName}
                            </h3>
                          )}
                          <TeamLogo code={leader.teamCode} size="xs" />
                        </div>

                        <div className="mt-1 flex items-baseline gap-2">
                          <AnimatedCounter
                            value={leader.value}
                            className={`font-display text-3xl font-extrabold ${accent.text}`}
                          />
                          <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                            {block.unit}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[#9CA3AF]">{leader.subLabel}</p>
                      </div>
                    </div>

                    {/* #2 to #5 Top-5 Leaderboard Rows */}
                    {runnersUp.length > 0 && (
                      <div className="relative mt-auto space-y-1.5 border-t border-white/8 pt-3.5">
                        {runnersUp.map((entry) => {
                          const rowContent = (
                            <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-3 py-2 text-xs transition hover:bg-white/[0.07]">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/8 font-grotesk text-[10px] font-extrabold text-[#CBD5E1]">
                                  {entry.rank}
                                </span>
                                <PlayerAvatar
                                  name={entry.playerName}
                                  teamCode={entry.teamCode}
                                  size="xs"
                                />
                                <span className="truncate font-medium text-[#E5E7EB]">
                                  {entry.playerName}
                                </span>
                                <span className="shrink-0 rounded bg-white/6 px-1.5 py-0.5 font-grotesk text-[9px] font-bold text-[#9CA3AF]">
                                  {entry.teamCode}
                                </span>
                              </div>
                              <span className="shrink-0 font-display text-sm font-extrabold text-white">
                                {entry.value}
                              </span>
                            </div>
                          );

                          return entry.playerSlug ? (
                            <Link key={`${entry.rank}-${entry.playerName}`} to={`/players/${entry.playerSlug}`}>
                              {rowContent}
                            </Link>
                          ) : (
                            <div key={`${entry.rank}-${entry.playerName}`}>{rowContent}</div>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                    <p className="text-xs font-medium text-[#9CA3AF]">
                      No Top 5 entries match these filters.
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Recharts Visualizations Grid (All 5 Requested Charts) */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* 1. Top Run Scorers */}
          <div className="arena-card rounded-[24px] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Top Run Scorers</h3>
                <p className="text-xs text-[#9CA3AF]">
                  IPL {season} {season >= 2025 ? 'verified top 5 leaders' : 'orange cap & demo ranking'}
                </p>
              </div>
              <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                Runs
              </span>
            </div>
            <div className="h-[260px] w-full">
              {runScorers.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={runScorers} layout="vertical" margin={{ left: 10, right: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
                    <XAxis type="number" stroke={axisStroke} fontSize={11} />
                    <YAxis
                      type="category"
                      dataKey="shortName"
                      stroke={labelStroke}
                      fontSize={12}
                      width={96}
                    />
                    <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: cursorFill }} />
                    <Bar dataKey="runs" radius={[0, 8, 8, 0]} barSize={22}>
                      {runScorers.map((_, i) => (
                        <Cell
                          key={i}
                          fill={i === 0 ? '#FBBF24' : i === 1 ? '#00D4FF' : '#8B5CF6'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#9CA3AF]">
                  No batters match this filter combination.
                </div>
              )}
            </div>
          </div>

          {/* 2. Top Wicket Takers */}
          <div className="arena-card rounded-[24px] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Top Wicket Takers</h3>
                <p className="text-xs text-[#9CA3AF]">
                  IPL {season} {season >= 2025 ? 'verified top 5 bowlers' : 'purple cap & demo ranking'}
                </p>
              </div>
              <span className="rounded-full bg-[#8B5CF6]/20 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
                Wickets
              </span>
            </div>
            <div className="h-[260px] w-full">
              {wicketTakers.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={wicketTakers} layout="vertical" margin={{ left: 10, right: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
                    <XAxis type="number" stroke={axisStroke} fontSize={11} />
                    <YAxis
                      type="category"
                      dataKey="shortName"
                      stroke={labelStroke}
                      fontSize={12}
                      width={96}
                    />
                    <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: cursorFill }} />
                    <Bar dataKey="wickets" radius={[0, 8, 8, 0]} barSize={22}>
                      {wicketTakers.map((_, i) => (
                        <Cell
                          key={i}
                          fill={i === 0 ? '#8B5CF6' : i === 1 ? '#00D4FF' : '#38BDF8'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#9CA3AF]">
                  No bowlers match this filter combination.
                </div>
              )}
            </div>
          </div>

          {/* 3. Team Win Percentage */}
          <div className="arena-card rounded-[24px] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Team Win Percentage</h3>
                <p className="text-xs text-[#9CA3AF]">Demo comparative share (top 6 franchises)</p>
              </div>
              <span className="rounded-full bg-[#00D4FF]/15 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#00D4FF]">
                Win %
              </span>
            </div>
            <div className="grid h-[260px] grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={winPctData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {winPctData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-1">
                {winPctData.map((entry) => (
                  <div key={entry.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[#E5E7EB]">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      {entry.name}
                    </span>
                    <span className="font-display font-bold text-white">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Player Performance Curve */}
          <div className="arena-card rounded-[24px] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Player Form Curve</h3>
                <p className="text-xs text-[#9CA3AF]">Demo run progression · IPL {season}</p>
              </div>
              <span className="rounded-full bg-[#00D4FF]/15 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#00D4FF]">
                Trend
              </span>
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                  <XAxis dataKey="match" stroke={axisStroke} fontSize={11} />
                  <YAxis stroke={axisStroke} fontSize={11} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="runs"
                    stroke="#00D4FF"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#00D4FF' }}
                    activeDot={{ r: 6, fill: '#FBBF24' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="strikeRate"
                    stroke="#8B5CF6"
                    strokeWidth={2.5}
                    strokeDasharray="5 4"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* 5. Team Comparison Bar Chart */}
        <div className="arena-card mt-5 rounded-[24px] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Franchise Win Rate & Title Comparison
              </h3>
              <p className="text-xs text-[#9CA3AF]">
                All 10 active IPL teams · verified title counts & demo aggregate win %
              </p>
            </div>
            <span className="rounded-full bg-[#FBBF24]/15 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
              All 10 Teams
            </span>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamCompareData} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="code" stroke={labelStroke} fontSize={12} />
                <YAxis stroke={axisStroke} fontSize={11} domain={[0, 70]} />
                <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: cursorFill }} />
                <Bar dataKey="winPct" name="Win %" radius={[8, 8, 0, 0]} maxBarSize={44}>
                  {teamCompareData.map((entry) => (
                    <Cell key={entry.code} fill={entry.color} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
