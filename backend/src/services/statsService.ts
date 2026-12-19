import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getSeedData } from './dataStore';
import { listTeams } from './teamsService';
import { listPlayers } from './playersService';

export async function getStatsSummary(season?: number) {
  const seed = getSeedData();
  const targetSeason = season || 2026;

  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.playerStatistics.findMany({
      where: { seasonYear: targetSeason },
      orderBy: [{ category: 'asc' }, { rank: 'asc' }],
    });
    if (rows.length > 0) {
      return {
        season: targetSeason,
        source: 'database',
        seasons: seed.seasons,
        records: rows,
      };
    }
  }

  return {
    season: targetSeason,
    source: 'local-fallback',
    seasons: seed.seasons,
    leaders: seed.seasonLeaders[String(targetSeason)] ?? null,
    allSeasonLeaders: seed.seasonLeaders,
  };
}

export async function getPlayerStatsLeaderboard() {
  const players = await listPlayers();
  return {
    topRunScorers: [...players]
      .sort((a, b) => b.stats.runs - a.stats.runs)
      .slice(0, 15),
    topWicketTakers: [...players]
      .sort((a, b) => b.stats.wickets - a.stats.wickets)
      .slice(0, 15),
  };
}

export async function getTeamStatsComparison() {
  const teams = await listTeams();
  return teams.map((t) => ({
    code: t.code,
    name: t.name,
    primaryColor: t.primaryColor,
    totalChampionships: t.totalChampionships,
    ...t.stats,
  }));
}
