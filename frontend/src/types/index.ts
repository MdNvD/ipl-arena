export type MatchStatus = 'LIVE' | 'UPCOMING' | 'COMPLETED';

export type PlayerRole = 'Batter' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper-Batter';

export type NationalityFilter = 'All' | 'Indian' | 'Overseas';

export type VideoCategory =
  | 'All'
  | 'Match Highlights'
  | 'Best Moments'
  | 'Player Interviews'
  | 'Press Conferences'
  | 'Behind the Scenes';

export type NewsCategory = 'All' | 'Latest' | 'Teams' | 'Players' | 'Tournaments' | 'Analysis';

export interface Team {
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
}

export interface Player {
  id: string;
  slug: string;
  name: string;
  teamCode: string;
  teamName: string;
  nationality: 'India' | 'Overseas';
  country: string;
  dateOfBirth: string;
  role: PlayerRole;
  battingStyle: string;
  bowlingStyle: string;
  jerseyNumber: number;
  imageKey: string;
  featured: boolean;
  stats: {
    matches: number;
    runs: number;
    wickets: number;
    average: number;
    strikeRate: number;
    economy?: number;
    highestScore: string;
    bestBowling?: string;
    fifties: number;
    hundreds: number;
    sixes: number;
    fours: number;
  };
  highlights: string[];
}

export interface BattingEntry {
  player: string;
  dismissal: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
}

export interface BowlingEntry {
  player: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface Match {
  id: string;
  matchNumber: number;
  season: number;
  stage: string;
  teamA: {
    code: string;
    name: string;
    score?: string;
    overs?: string;
  };
  teamB: {
    code: string;
    name: string;
    score?: string;
    overs?: string;
  };
  date: string;
  time: string;
  venue: string;
  city: string;
  status: MatchStatus;
  result?: string;
  playerOfTheMatch?: string;
  toss?: string;
  inningsA?: {
    batting: BattingEntry[];
    bowling: BowlingEntry[];
    fallOfWickets: string[];
  };
  inningsB?: {
    batting: BattingEntry[];
    bowling: BowlingEntry[];
    fallOfWickets: string[];
  };
  playingXIA?: string[];
  playingXIB?: string[];
}

export interface SeasonStatLeader {
  id: string;
  category:
    | 'Orange Cap'
    | 'Purple Cap'
    | 'Most Sixes'
    | 'Most Fours'
    | 'Highest Strike Rate'
    | 'Best Bowling Figures';
  playerName: string;
  playerSlug: string;
  teamCode: string;
  nationality: 'Indian' | 'Overseas';
  season: number;
  value: string;
  numericValue: number;
  unit: string;
  subLabel: string;
  rank: number;
  accent: 'gold' | 'purple' | 'blue';
  imageKey: string;
}

export interface RunScorerRow {
  name: string;
  shortName: string;
  teamCode: string;
  nationality: 'Indian' | 'Overseas';
  runs: number;
  average: number;
  strikeRate: number;
  season: number;
}

export interface WicketTakerRow {
  name: string;
  shortName: string;
  teamCode: string;
  nationality: 'Indian' | 'Overseas';
  wickets: number;
  economy: number;
  season: number;
}

export interface PerformancePoint {
  match: string;
  runs: number;
  strikeRate: number;
}

export interface VideoItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnailKey: string;
  thumbnailUrl?: string;
  duration: string;
  publishedAt: string;
  category: Exclude<VideoCategory, 'All'>;
  views: string;
  embedUrl: string;
  externalUrl?: string;
  featured: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: Exclude<NewsCategory, 'All'>;
  author: string;
  publishedAt: string;
  readTime: string;
  thumbnailKey: string;
  thumbnailUrl?: string;
  externalUrl?: string;
  relatedTeams: string[];
  featured: boolean;
}
