import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getAllMatchesFallback, type MatchRecord } from './dataStore';

export interface MatchFilterOptions {
  season?: number;
  team?: string;
  status?: 'LIVE' | 'UPCOMING' | 'COMPLETED';
  search?: string;
  limit?: number;
  offset?: number;
}

export async function listMatches(filters: MatchFilterOptions = {}): Promise<{
  total: number;
  items: MatchRecord[];
}> {
  let matches: MatchRecord[] = getAllMatchesFallback();

  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.match.findMany({
      orderBy: [{ seasonYear: 'desc' }, { matchNumber: 'desc' }],
    });
    if (rows.length > 0) {
      matches = rows.map((m) => ({
        id: m.id,
        matchNumber: m.matchNumber,
        season: m.seasonYear,
        stage: m.stage,
        status: m.status,
        date: m.date,
        time: m.time,
        venue: m.venue,
        city: m.city,
        teamA: {
          code: m.teamACode,
          name: m.teamAName,
          score: m.teamAScore ?? undefined,
          overs: m.teamAOvers ?? undefined,
        },
        teamB: {
          code: m.teamBCode,
          name: m.teamBName,
          score: m.teamBScore ?? undefined,
          overs: m.teamBOvers ?? undefined,
        },
        toss: m.toss ?? undefined,
        result: m.result ?? undefined,
        playerOfTheMatch: m.playerOfTheMatch ?? undefined,
      }));
    }
  }

  const team = filters.team?.trim().toUpperCase();
  const q = filters.search?.trim().toLowerCase();

  const filtered = matches.filter((m) => {
    const sOk = !filters.season || m.season === filters.season;
    const tOk =
      !team ||
      team === 'ALL' ||
      m.teamA.code.toUpperCase() === team ||
      m.teamB.code.toUpperCase() === team ||
      (team === 'PBKS' && (m.teamA.code === 'KXIP' || m.teamB.code === 'KXIP')) ||
      (team === 'DC' && (m.teamA.code === 'DD' || m.teamB.code === 'DD'));
    const stOk = !filters.status || m.status === filters.status;
    const qOk =
      !q ||
      m.teamA.name.toLowerCase().includes(q) ||
      m.teamB.name.toLowerCase().includes(q) ||
      m.venue.toLowerCase().includes(q) ||
      m.city.toLowerCase().includes(q) ||
      String(m.season).includes(q);
    return sOk && tOk && stOk && qOk;
  });

  const offset = filters.offset && filters.offset > 0 ? filters.offset : 0;
  const limit =
    filters.limit && filters.limit > 0 ? Math.min(filters.limit, 1500) : filtered.length;

  return {
    total: filtered.length,
    items: filtered.slice(offset, offset + limit),
  };
}

export async function findMatchById(id: string): Promise<MatchRecord | null> {
  const { items } = await listMatches();
  return items.find((m) => m.id === id) ?? null;
}
