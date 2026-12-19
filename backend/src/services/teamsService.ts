import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getSeedData } from './dataStore';

export async function listTeams() {
  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.team.findMany({
      include: { teamStats: { orderBy: { seasonYear: 'desc' }, take: 1 } },
      orderBy: { totalChampionships: 'desc' },
    });
    if (rows.length > 0) {
      return rows.map((t) => ({
        id: t.id,
        slug: t.slug,
        code: t.code,
        name: t.name,
        shortName: t.shortName,
        owner: t.owner,
        homeGround: t.homeGround,
        city: t.city,
        captain: t.captain,
        headCoach: t.headCoach,
        battingCoach: t.battingCoach,
        bowlingCoach: t.bowlingCoach,
        fieldingCoach: t.fieldingCoach,
        championshipYears: t.championshipYears,
        totalChampionships: t.totalChampionships,
        description: t.description,
        primaryColor: t.primaryColor,
        secondaryColor: t.secondaryColor,
        accentColor: t.accentColor,
        gradient: t.gradient,
        stats: t.teamStats[0]
          ? {
              matchesPlayed: t.teamStats[0].matchesPlayed,
              wins: t.teamStats[0].wins,
              losses: t.teamStats[0].losses,
              winPercentage: t.teamStats[0].winPercentage,
              highestScore: t.teamStats[0].highestScore,
              titles: t.teamStats[0].titles,
            }
          : {
              matchesPlayed: 0,
              wins: 0,
              losses: 0,
              winPercentage: 0,
              highestScore: '0/0',
              titles: t.totalChampionships,
            },
      }));
    }
  }
  return getSeedData().teams;
}

export async function findTeamBySlug(slug: string) {
  const teams = await listTeams();
  return teams.find((t) => t.slug === slug || t.code.toLowerCase() === slug.toLowerCase()) ?? null;
}
