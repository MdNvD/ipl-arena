import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getSeedData } from './dataStore';

export interface PlayerFilterOptions {
  team?: string;
  role?: string;
  nationality?: string;
  search?: string;
}

const ROLE_ENUM_TO_LABEL: Record<string, string> = {
  BATTER: 'Batter',
  WICKETKEEPER_BATTER: 'Wicketkeeper-Batter',
  ALL_ROUNDER: 'All-Rounder',
  BOWLER: 'Bowler',
};

export async function listPlayers(filters: PlayerFilterOptions = {}) {
  let players = getSeedData().players;

  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.player.findMany({
      include: { team: { select: { name: true } } },
      orderBy: [{ isFeatured: 'desc' }, { runs: 'desc' }],
    });
    if (rows.length > 0) {
      players = rows.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        teamCode: p.teamCode,
        teamName: p.team.name,
        nationality: p.nationality,
        dateOfBirth: p.dateOfBirth ?? undefined,
        role: ROLE_ENUM_TO_LABEL[p.role] ?? p.role,
        battingStyle: p.battingStyle ?? undefined,
        bowlingStyle: p.bowlingStyle ?? undefined,
        jerseyNumber: p.jerseyNumber,
        isCaptain: p.isCaptain,
        featured: p.isFeatured,
        iplt20Url: p.iplt20Url ?? undefined,
        stats: {
          matches: p.matchesPlayed,
          runs: p.runs,
          wickets: p.wickets,
          average: p.average,
          strikeRate: p.strikeRate,
          economy: p.economy ?? undefined,
          highestScore: p.highestScore ?? undefined,
          bestBowling: p.bestBowling ?? undefined,
          fifties: p.fifties,
          hundreds: p.hundreds,
          fours: p.fours,
          sixes: p.sixes,
        },
      }));
    }
  }

  const team = filters.team?.trim().toUpperCase();
  const role = filters.role?.trim().toLowerCase();
  const nat = filters.nationality?.trim().toLowerCase();
  const q = filters.search?.trim().toLowerCase();

  return players.filter((p) => {
    const teamOk = !team || team === 'ALL' || p.teamCode.toUpperCase() === team;
    const roleOk = !role || role === 'all' || p.role.toLowerCase() === role;
    const natOk =
      !nat ||
      nat === 'all' ||
      (nat === 'indian'
        ? p.nationality.toLowerCase() === 'india' || p.nationality.toLowerCase() === 'indian'
        : p.nationality.toLowerCase() === 'overseas');
    const qOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.teamCode.toLowerCase().includes(q) ||
      p.teamName.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q);
    return teamOk && roleOk && natOk && qOk;
  });
}

export async function findPlayerBySlug(slug: string) {
  const players = await listPlayers();
  return players.find((p) => p.slug === slug) ?? null;
}
