import fs from 'fs';
import path from 'path';

export interface SeedDataPayload {
  teams: Array<{
    id: string;
    slug: string;
    code: string;
    name: string;
    shortName: string;
    owner: string;
    homeGround: string;
    city: string;
    captain: string;
    headCoach: string;
    battingCoach: string;
    bowlingCoach: string;
    fieldingCoach: string;
    championshipYears: number[];
    totalChampionships: number;
    description: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    gradient: string;
    stats: {
      matchesPlayed: number;
      wins: number;
      losses: number;
      winPercentage: number;
      highestScore: string;
      titles: number;
    };
  }>;
  players: Array<{
    id: string;
    slug: string;
    name: string;
    teamCode: string;
    teamName: string;
    nationality: string;
    dateOfBirth?: string;
    role: string;
    battingStyle?: string;
    bowlingStyle?: string;
    jerseyNumber: number;
    isCaptain?: boolean;
    featured?: boolean;
    stats: {
      matches: number;
      runs: number;
      wickets: number;
      average: number;
      strikeRate: number;
      economy?: number;
      highestScore?: string;
      bestBowling?: string;
      fifties?: number;
      hundreds?: number;
      fours?: number;
      sixes?: number;
    };
    iplt20Url?: string;
  }>;
  videos: Array<{
    id: string;
    slug: string;
    title: string;
    description: string;
    thumbnailKey: string;
    thumbnailUrl?: string;
    duration: string;
    publishedAt: string;
    category: string;
    views: string;
    embedUrl?: string;
    externalUrl?: string;
    featured?: boolean;
  }>;
  news: Array<{
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string[];
    category: string;
    author: string;
    publishedAt: string;
    readTime: string;
    thumbnailKey: string;
    thumbnailUrl?: string;
    externalUrl?: string;
    relatedTeams?: string[];
    featured?: boolean;
  }>;
  seasons: Array<{
    year: number;
    label: string;
    championCode: string | null;
    isCompleted: boolean;
  }>;
  seasonLeaders: Record<
    string,
    {
      orangeCap: { playerName: string; teamCode: string; value: string };
      purpleCap: { playerName: string; teamCode: string; value: string };
    }
  >;
}

export interface MatchRecord {
  id: string;
  matchNumber: number;
  season: number;
  stage: string;
  teamA: { code: string; name: string; score?: string; overs?: string };
  teamB: { code: string; name: string; score?: string; overs?: string };
  date: string;
  time: string;
  venue: string;
  city: string;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED';
  toss?: string;
  result?: string;
  playerOfTheMatch?: string;
}

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');
const SEED_PATH = path.join(ROOT_DIR, 'prisma', 'data', 'seed-data.json');
const MATCHES_PATH = path.join(ROOT_DIR, 'frontend', 'public', 'data', 'all-matches.json');

let cachedSeed: SeedDataPayload | null = null;
let cachedMatches: MatchRecord[] | null = null;

export function getSeedData(): SeedDataPayload {
  if (!cachedSeed) {
    const raw = fs.readFileSync(SEED_PATH, 'utf8');
    cachedSeed = JSON.parse(raw) as SeedDataPayload;
  }
  return cachedSeed;
}

export function getAllMatchesFallback(): MatchRecord[] {
  if (!cachedMatches) {
    const raw = fs.readFileSync(MATCHES_PATH, 'utf8');
    cachedMatches = JSON.parse(raw) as MatchRecord[];
  }
  return cachedMatches;
}
