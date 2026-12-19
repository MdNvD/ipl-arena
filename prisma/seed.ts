import fs from 'fs';
import path from 'path';
import { PrismaClient, PlayerRole, MatchStatus } from '../backend/node_modules/.prisma/client';

const prisma = new PrismaClient();

const ROLE_TO_ENUM: Record<string, PlayerRole> = {
  Batter: PlayerRole.BATTER,
  'Wicketkeeper-Batter': PlayerRole.WICKETKEEPER_BATTER,
  'All-Rounder': PlayerRole.ALL_ROUNDER,
  Bowler: PlayerRole.BOWLER,
};

async function main() {
  const seedPath = path.resolve(__dirname, 'data', 'seed-data.json');
  const matchesPath = path.resolve(
    __dirname,
    '..',
    'frontend',
    'public',
    'data',
    'all-matches.json'
  );

  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  const matches = JSON.parse(fs.readFileSync(matchesPath, 'utf8'));

  console.log(`Seeding ${seed.seasons.length} seasons...`);
  for (const s of seed.seasons) {
    await prisma.season.upsert({
      where: { year: s.year },
      update: { label: s.label, championCode: s.championCode, isCompleted: s.isCompleted },
      create: s,
    });
  }

  console.log(`Seeding ${seed.teams.length} teams...`);
  const validTeamCodes = new Set<string>();
  for (const t of seed.teams) {
    validTeamCodes.add(t.code);
    await prisma.team.upsert({
      where: { code: t.code },
      update: {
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
      },
      create: {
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
      },
    });

    await prisma.teamStatistics.upsert({
      where: { seasonYear_teamCode: { seasonYear: 2026, teamCode: t.code } },
      update: {
        matchesPlayed: t.stats.matchesPlayed,
        wins: t.stats.wins,
        losses: t.stats.losses,
        winPercentage: t.stats.winPercentage,
        highestScore: t.stats.highestScore,
        titles: t.stats.titles,
      },
      create: {
        seasonYear: 2026,
        teamCode: t.code,
        matchesPlayed: t.stats.matchesPlayed,
        wins: t.stats.wins,
        losses: t.stats.losses,
        winPercentage: t.stats.winPercentage,
        highestScore: t.stats.highestScore,
        titles: t.stats.titles,
      },
    });
  }

  console.log(`Seeding ${seed.players.length} players...`);
  for (const p of seed.players) {
    if (!validTeamCodes.has(p.teamCode)) continue;
    await prisma.player.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        teamCode: p.teamCode,
        nationality: p.nationality,
        role: ROLE_TO_ENUM[p.role] ?? PlayerRole.BATTER,
        matchesPlayed: p.stats.matches ?? 0,
        runs: p.stats.runs ?? 0,
        wickets: p.stats.wickets ?? 0,
        average: p.stats.average ?? 0,
        strikeRate: p.stats.strikeRate ?? 0,
        economy: p.stats.economy ?? null,
        highestScore: p.stats.highestScore ?? null,
        bestBowling: p.stats.bestBowling ?? null,
        fifties: p.stats.fifties ?? 0,
        hundreds: p.stats.hundreds ?? 0,
        fours: p.stats.fours ?? 0,
        sixes: p.stats.sixes ?? 0,
        isCaptain: Boolean(p.isCaptain),
        isFeatured: Boolean(p.featured),
        iplt20Url: p.iplt20Url ?? null,
      },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        teamCode: p.teamCode,
        nationality: p.nationality,
        dateOfBirth: p.dateOfBirth ?? null,
        role: ROLE_TO_ENUM[p.role] ?? PlayerRole.BATTER,
        battingStyle: p.battingStyle ?? null,
        bowlingStyle: p.bowlingStyle ?? null,
        jerseyNumber: p.jerseyNumber ?? 0,
        isCaptain: Boolean(p.isCaptain),
        isFeatured: Boolean(p.featured),
        matchesPlayed: p.stats.matches ?? 0,
        runs: p.stats.runs ?? 0,
        wickets: p.stats.wickets ?? 0,
        average: p.stats.average ?? 0,
        strikeRate: p.stats.strikeRate ?? 0,
        economy: p.stats.economy ?? null,
        highestScore: p.stats.highestScore ?? null,
        bestBowling: p.stats.bestBowling ?? null,
        fifties: p.stats.fifties ?? 0,
        hundreds: p.stats.hundreds ?? 0,
        fours: p.stats.fours ?? 0,
        sixes: p.stats.sixes ?? 0,
        iplt20Url: p.iplt20Url ?? null,
      },
    });
  }

  console.log(`Seeding ${matches.length} matches...`);
  for (const m of matches) {
    const teamACode = validTeamCodes.has(m.teamA.code) ? m.teamA.code : null;
    const teamBCode = validTeamCodes.has(m.teamB.code) ? m.teamB.code : null;
    if (!teamACode && !teamBCode) continue;
    await prisma.match.upsert({
      where: { id: m.id },
      update: {
        result: m.result ?? null,
        playerOfTheMatch: m.playerOfTheMatch ?? null,
        teamAScore: m.teamA.score ?? null,
        teamAOvers: m.teamA.overs ?? null,
        teamBScore: m.teamB.score ?? null,
        teamBOvers: m.teamB.overs ?? null,
      },
      create: {
        id: m.id,
        seasonYear: m.season,
        matchNumber: m.matchNumber,
        stage: m.stage,
        status:
          m.status === 'LIVE'
            ? MatchStatus.LIVE
            : m.status === 'UPCOMING'
              ? MatchStatus.UPCOMING
              : MatchStatus.COMPLETED,
        date: m.date,
        time: m.time,
        venue: m.venue,
        city: m.city,
        teamACode: m.teamA.code,
        teamAName: m.teamA.name,
        teamAScore: m.teamA.score ?? null,
        teamAOvers: m.teamA.overs ?? null,
        teamARefCode: teamACode,
        teamBCode: m.teamB.code,
        teamBName: m.teamB.name,
        teamBScore: m.teamB.score ?? null,
        teamBOvers: m.teamB.overs ?? null,
        teamBRefCode: teamBCode,
        toss: m.toss ?? null,
        result: m.result ?? null,
        playerOfTheMatch: m.playerOfTheMatch ?? null,
      },
    });
  }

  console.log(`Seeding ${seed.videos.length} videos...`);
  for (const v of seed.videos) {
    await prisma.video.upsert({
      where: { id: v.id },
      update: { title: v.title, views: v.views },
      create: {
        id: v.id,
        title: v.title,
        description: v.description,
        category: v.category,
        duration: v.duration,
        publishedAt: v.publishedAt,
        views: v.views,
        thumbnailUrl: v.thumbnailUrl ?? null,
        thumbnailKey: v.thumbnailKey,
        externalUrl: v.externalUrl ?? 'https://www.iplt20.com/videos',
        isFeatured: Boolean(v.featured),
      },
    });
  }

  console.log(`Seeding ${seed.news.length} news articles...`);
  for (const a of seed.news) {
    await prisma.newsArticle.upsert({
      where: { slug: a.slug },
      update: { title: a.title },
      create: {
        id: a.id,
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        content: Array.isArray(a.content) ? a.content.join('\n\n') : String(a.content),
        category: a.category,
        author: a.author,
        publishedAt: a.publishedAt,
        readTime: a.readTime,
        thumbnailUrl: a.thumbnailUrl ?? null,
        thumbnailKey: a.thumbnailKey,
        externalUrl: a.externalUrl ?? null,
        isFeatured: Boolean(a.featured),
      },
    });
  }

  if (Array.isArray(seed.playerStats) && seed.playerStats.length > 0) {
    console.log(`Seeding ${seed.playerStats.length} player statistics records...`);
    const allPlayers = await prisma.player.findMany({ select: { id: true, slug: true } });
    const playerBySlug = new Map(allPlayers.map((p) => [p.slug, p.id]));
    for (const ps of seed.playerStats) {
      const playerId = ps.playerSlug ? playerBySlug.get(ps.playerSlug) ?? null : null;
      await prisma.playerStatistics.upsert({
        where: {
          seasonYear_category_rank: {
            seasonYear: ps.seasonYear,
            category: ps.category,
            rank: ps.rank,
          },
        },
        update: {
          playerId,
          playerName: ps.playerName,
          teamCode: ps.teamCode,
          value: ps.value,
          numericVal: ps.numericVal,
          isVerified: Boolean(ps.isVerified),
        },
        create: {
          seasonYear: ps.seasonYear,
          playerId,
          playerName: ps.playerName,
          teamCode: ps.teamCode,
          category: ps.category,
          rank: ps.rank,
          value: ps.value,
          numericVal: ps.numericVal,
          isVerified: Boolean(ps.isVerified),
        },
      });
    }
  }

  console.log('Seed completed cleanly.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
