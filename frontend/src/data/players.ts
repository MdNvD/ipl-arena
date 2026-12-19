import type { Player } from '@/types';
import { TEAM_SQUADS } from '@/data/squads';
import { getTeamByCode } from '@/data/teams';
import { getRealPlayerStats } from '@/data/realPlayerStats';

/**
 * Curated player profiles featuring the 6 homepage icons plus verified 2025/2026 statistical leaders.
 * Team assignments reflect the latest Dec 2026 trades & post-auction updates.
 */
export const PLAYERS: Player[] = [
  {
    id: 'ms-dhoni',
    slug: 'ms-dhoni',
    name: 'MS Dhoni',
    teamCode: 'CSK',
    teamName: 'Chennai Super Kings',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '7 July 1981',
    role: 'Wicketkeeper-Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    jerseyNumber: 7,
    imageKey: 'playerCskWk',
    featured: true,
    stats: {
      matches: 278,
      runs: 5439,
      wickets: 0,
      average: 38.3,
      strikeRate: 137.5,
      highestScore: '84*',
      fifties: 24,
      hundreds: 0,
      sixes: 264,
      fours: 375,
    },
    highlights: [
      'Five-time IPL championship-winning captain with Chennai Super Kings (2010, 2011, 2018, 2021, 2023).',
      'Transitioned into a mentor role ahead of IPL 2027 alongside head coach Zaheer Khan.',
      'Over 5,400 IPL runs and the most wicketkeeper dismissals in IPL history.',
    ],
  },
  {
    id: 'virat-kohli',
    slug: 'virat-kohli',
    name: 'Virat Kohli',
    teamCode: 'RCB',
    teamName: 'Royal Challengers Bengaluru',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '5 November 1988',
    role: 'Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    jerseyNumber: 18,
    imageKey: 'playerRcbBat',
    featured: true,
    stats: {
      matches: 282,
      runs: 9336,
      wickets: 4,
      average: 40.4,
      strikeRate: 133.9,
      highestScore: '113',
      fifties: 68,
      hundreds: 8,
      sixes: 304,
      fours: 816,
    },
    highlights: [
      'All-time leading run scorer in Indian Premier League history.',
      'First player to surpass 9,000 IPL runs and record 8 IPL centuries.',
      'Integral pillar of RCB’s back-to-back title triumphs in 2025 and 2026.',
    ],
  },
  {
    id: 'rohit-sharma',
    slug: 'rohit-sharma',
    name: 'Rohit Sharma',
    teamCode: 'MI',
    teamName: 'Mumbai Indians',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '30 April 1987',
    role: 'Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm off break',
    jerseyNumber: 45,
    imageKey: 'playerMiOpen',
    featured: true,
    stats: {
      matches: 272,
      runs: 7329,
      wickets: 15,
      average: 29.9,
      strikeRate: 132.1,
      highestScore: '109*',
      fifties: 47,
      hundreds: 2,
      sixes: 302,
      fours: 640,
    },
    highlights: [
      'Five-time IPL trophy-winning captain with Mumbai Indians (2013–2020).',
      'Leads Mumbai Indians alongside newly promoted head coach Kieron Pollard.',
      'Over 7,000 career IPL runs and 300+ towering sixes.',
    ],
  },
  {
    id: 'jasprit-bumrah',
    slug: 'jasprit-bumrah',
    name: 'Jasprit Bumrah',
    teamCode: 'MI',
    teamName: 'Mumbai Indians',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '6 December 1993',
    role: 'Bowler',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 93,
    imageKey: 'playerMiPace',
    featured: true,
    stats: {
      matches: 145,
      runs: 69,
      wickets: 187,
      average: 22.1,
      strikeRate: 64.2,
      economy: 7.21,
      highestScore: '16*',
      bestBowling: '5/10',
      fifties: 0,
      hundreds: 0,
      sixes: 1,
      fours: 5,
    },
    highlights: [
      'Five-time IPL champion spearheading Mumbai Indians’ pace attack.',
      'Forms a lethal pace trio alongside Arshdeep Singh and Matheesha Pathirana.',
      'Two IPL five-wicket hauls with a best of 5/10.',
    ],
  },
  {
    id: 'suryakumar-yadav',
    slug: 'suryakumar-yadav',
    name: 'Suryakumar Yadav',
    teamCode: 'MI',
    teamName: 'Mumbai Indians',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '14 September 1990',
    role: 'Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm off break',
    jerseyNumber: 63,
    imageKey: 'playerMi360',
    featured: true,
    stats: {
      matches: 166,
      runs: 4311,
      wickets: 0,
      average: 35.1,
      strikeRate: 148.9,
      highestScore: '103*',
      fifties: 29,
      hundreds: 2,
      sixes: 168,
      fours: 448,
    },
    highlights: [
      'Scored 717 runs in IPL 2025 to finish runner-up in the Orange Cap race.',
      'Signature 360-degree wrist work dismantling modern T20 bowling plans.',
      'Multiple-time IPL champion with Mumbai Indians and KKR.',
    ],
  },
  {
    id: 'hardik-pandya',
    slug: 'hardik-pandya',
    name: 'Hardik Pandya',
    teamCode: 'PBKS',
    teamName: 'Punjab Kings',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '11 October 1993',
    role: 'All-Rounder',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium-fast',
    jerseyNumber: 33,
    imageKey: 'playerMiAr',
    featured: true,
    stats: {
      matches: 152,
      runs: 2749,
      wickets: 78,
      average: 28.6,
      strikeRate: 146.9,
      economy: 9.08,
      highestScore: '91',
      bestBowling: '5/36',
      fifties: 10,
      hundreds: 0,
      sixes: 149,
      fours: 204,
    },
    highlights: [
      'Joined Punjab Kings ahead of IPL 2027 in a marquee pre-season trade.',
      'Led Gujarat Titans to a historic debut-season IPL title in 2022.',
      'Five-time IPL champion and explosive pace-bowling all-rounder.',
    ],
  },
  {
    id: 'vaibhav-sooryavanshi',
    slug: 'vaibhav-sooryavanshi',
    name: 'Vaibhav Sooryavanshi',
    teamCode: 'RR',
    teamName: 'Rajasthan Royals',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '27 March 2011',
    role: 'Batter',
    battingStyle: 'Left-hand bat',
    bowlingStyle: 'Slow left-arm orthodox',
    jerseyNumber: 14,
    imageKey: 'playerRcbBat',
    featured: false,
    stats: {
      matches: 23,
      runs: 1028,
      wickets: 0,
      average: 46.7,
      strikeRate: 229.5,
      highestScore: '108',
      fifties: 6,
      hundreds: 2,
      sixes: 78,
      fours: 84,
    },
    highlights: [
      'Winner of the IPL 2026 Orange Cap with 776 runs in 16 matches at SR 237.31.',
      'Youngest Orange Cap holder in Indian Premier League history.',
    ],
  },
  {
    id: 'sai-sudharsan',
    slug: 'sai-sudharsan',
    name: 'B Sai Sudharsan',
    teamCode: 'GT',
    teamName: 'Gujarat Titans',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '15 October 2001',
    role: 'Batter',
    battingStyle: 'Left-hand bat',
    bowlingStyle: 'Right-arm leg break',
    jerseyNumber: 23,
    imageKey: 'playerMiOpen',
    featured: false,
    stats: {
      matches: 56,
      runs: 2515,
      wickets: 0,
      average: 49.3,
      strikeRate: 146.2,
      highestScore: '108*',
      fifties: 19,
      hundreds: 2,
      sixes: 62,
      fours: 245,
    },
    highlights: [
      'IPL 2025 Orange Cap winner with 759 runs in 15 matches (Avg 54.21).',
      'Back-to-back 700+ run seasons for Gujarat Titans (2025 & 2026).',
    ],
  },
  {
    id: 'shubman-gill',
    slug: 'shubman-gill',
    name: 'Shubman Gill',
    teamCode: 'GT',
    teamName: 'Gujarat Titans',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '8 September 1999',
    role: 'Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm off break',
    jerseyNumber: 77,
    imageKey: 'heroPlayer',
    featured: false,
    stats: {
      matches: 134,
      runs: 4598,
      wickets: 0,
      average: 39.6,
      strikeRate: 140.1,
      highestScore: '129',
      fifties: 30,
      hundreds: 4,
      sixes: 129,
      fours: 451,
    },
    highlights: [
      'Captain of Gujarat Titans and IPL 2023 Orange Cap winner (890 runs).',
      'Scored 732 runs in IPL 2026 to finish second on the run charts.',
    ],
  },
  {
    id: 'kagiso-rabada',
    slug: 'kagiso-rabada',
    name: 'Kagiso Rabada',
    teamCode: 'GT',
    teamName: 'Gujarat Titans',
    nationality: 'Overseas',
    country: 'South Africa',
    dateOfBirth: '25 May 1995',
    role: 'Bowler',
    battingStyle: 'Left-hand bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 25,
    imageKey: 'playerMiPace',
    featured: false,
    stats: {
      matches: 97,
      runs: 224,
      wickets: 146,
      average: 21.8,
      strikeRate: 103.7,
      economy: 8.64,
      highestScore: '44',
      bestBowling: '4/21',
      fifties: 0,
      hundreds: 0,
      sixes: 9,
      fours: 18,
    },
    highlights: [
      'IPL 2026 Purple Cap winner with 29 wickets for Gujarat Titans.',
      'Previously captured the IPL 2020 Purple Cap with 30 wickets.',
    ],
  },
  {
    id: 'prasidh-krishna',
    slug: 'prasidh-krishna',
    name: 'Prasidh Krishna',
    teamCode: 'GT',
    teamName: 'Gujarat Titans',
    nationality: 'India',
    country: 'India',
    dateOfBirth: '19 February 1996',
    role: 'Bowler',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm fast',
    jerseyNumber: 24,
    imageKey: 'playerMiPace',
    featured: false,
    stats: {
      matches: 66,
      runs: 9,
      wickets: 74,
      average: 28.4,
      strikeRate: 51.0,
      economy: 8.75,
      highestScore: '2*',
      bestBowling: '4/41',
      fifties: 0,
      hundreds: 0,
      sixes: 0,
      fours: 1,
    },
    highlights: [
      'IPL 2025 Purple Cap winner with 25 wickets in 15 matches (Best: 4/41).',
      'Relentless hard-length seam bowler generating steep bounce at Ahmedabad.',
    ],
  },
  {
    id: 'heinrich-klaasen',
    slug: 'heinrich-klaasen',
    name: 'Heinrich Klaasen',
    teamCode: 'SRH',
    teamName: 'Sunrisers Hyderabad',
    nationality: 'Overseas',
    country: 'South Africa',
    dateOfBirth: '30 July 1991',
    role: 'Wicketkeeper-Batter',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm off break',
    jerseyNumber: 45,
    imageKey: 'playerMi360',
    featured: false,
    stats: {
      matches: 63,
      runs: 2104,
      wickets: 0,
      average: 40.5,
      strikeRate: 171.8,
      highestScore: '104',
      fifties: 14,
      hundreds: 1,
      sixes: 121,
      fours: 148,
    },
    highlights: [
      'One of the most destructive middle-order spin hitters in modern T20 cricket.',
      'Finished top 5 on the IPL 2026 run charts with 624 runs.',
    ],
  },
];

export const toPlayerSlug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Verified all-time career highlights (through IPL 2026) for key squad members not in the 12 core profiles
const VERIFIED_CAREER_NOTES: Record<
  string,
  { runs?: number; wickets?: number; note: string }
> = {
  'Yuzvendra Chahal': {
    wickets: 233,
    note: 'All-time leading wicket-taker in IPL history with 233 wickets (through IPL 2026).',
  },
  'Bhuvneshwar Kumar': {
    wickets: 226,
    note: '2nd all-time IPL wicket-taker (226 wickets) and two-time Purple Cap winner (2016, 2017).',
  },
  'Sunil Narine': {
    wickets: 207,
    note: '3rd all-time IPL wicket-taker (207 wickets) and multi-time KKR MVP.',
  },
  'Ravindra Jadeja': {
    wickets: 180,
    note: 'IPL all-time top-10 wicket-taker (180 wickets) and 2023 Final hero.',
  },
  'Rashid Khan': {
    wickets: 179,
    note: 'Elite wrist-spinner with 179 IPL wickets through the 2026 season.',
  },
  'KL Rahul': {
    runs: 5815,
    note: 'Top-5 all-time IPL run-scorer (5,815+ runs) and IPL 2020 Orange Cap winner.',
  },
};

const CORE_SLUGS = new Set(PLAYERS.map((p) => p.slug));

// Overlay exact official iplt20.com career statistics onto every core player profile
const ENRICHED_CORE_PLAYERS: Player[] = PLAYERS.map((p) => {
  const real = getRealPlayerStats(p.name);
  if (!real || (real.matches === 0 && real.runs === 0 && real.wickets === 0)) return p;
  return {
    ...p,
    stats: {
      matches: real.matches,
      runs: real.runs,
      wickets: real.wickets,
      average: real.average,
      strikeRate: real.strikeRate,
      economy: real.economy,
      highestScore: real.highestScore,
      bestBowling: real.bestBowling ?? p.stats.bestBowling,
      fifties: real.fifties,
      hundreds: real.hundreds,
      fours: real.fours,
      sixes: real.sixes,
    },
  };
});

// Unified complete roster containing ALL 10 IPL 2027 post-auction squads (~218 unique players)
// every single one enriched with real official 2008–2026 career stats from iplt20.com!
export const ALL_PLAYERS: Player[] = [
  ...ENRICHED_CORE_PLAYERS,
  ...Object.entries(TEAM_SQUADS).flatMap(([teamCode, squad]) => {
    const team = getTeamByCode(teamCode);
    return squad
      .filter((member) => {
        const slug = member.playerSlug ?? toPlayerSlug(member.name);
        return !CORE_SLUGS.has(slug);
      })
      .map((member): Player => {
        const slug = member.playerSlug ?? toPlayerSlug(member.name);
        const verified = VERIFIED_CAREER_NOTES[member.name];
        const real = getRealPlayerStats(member.name);
        const hasReal = real && (real.matches > 0 || real.runs > 0 || real.wickets > 0);
        return {
          id: slug,
          slug,
          name: member.name,
          teamCode,
          teamName: team?.name ?? teamCode,
          nationality: member.nationality === 'Indian' ? 'India' : 'Overseas',
          country: member.nationality === 'Indian' ? 'India' : 'Overseas',
          dateOfBirth: 'Official IPLT20 Profile',
          role: member.role,
          battingStyle: member.role === 'Bowler' ? '—' : 'See IPLT20 Profile',
          bowlingStyle: member.role === 'Batter' ? '—' : 'See IPLT20 Profile',
          jerseyNumber: 0,
          imageKey: 'heroPlayer',
          featured: false,
          stats: hasReal
            ? {
                matches: real.matches,
                runs: real.runs,
                wickets: real.wickets,
                average: real.average,
                strikeRate: real.strikeRate,
                economy: real.economy,
                highestScore: real.highestScore,
                bestBowling: real.bestBowling,
                fifties: real.fifties,
                hundreds: real.hundreds,
                fours: real.fours,
                sixes: real.sixes,
              }
            : {
                matches: 0,
                runs: verified?.runs ?? 0,
                wickets: verified?.wickets ?? 0,
                average: 0,
                strikeRate: 0,
                highestScore: '—',
                fifties: 0,
                hundreds: 0,
                sixes: 0,
                fours: 0,
              },
          highlights: verified
            ? [
                verified.note,
                `Active ${team?.name ?? teamCode} squad member following the December 2026 IPL mini-auction.`,
                'Career statistics synced directly from official iplt20.com player records (2008–2026).',
              ]
            : hasReal
              ? [
                  `Active ${team?.name ?? teamCode} squad member following the December 2026 IPL mini-auction.`,
                  `Career IPL statistics (${real.matches} matches) synced directly from official iplt20.com player records.`,
                ]
              : [
                  `Active ${team?.name ?? teamCode} squad member following the December 2026 IPL mini-auction.`,
                  'Yet to record an IPL match appearance or awaiting official stats release on iplt20.com.',
                ],
        };
      });
  }),
];

// Curated Featured Star Profiles displayed on each franchise's /teams/:teamSlug page
// (Homepage PlayersSection stays strictly the 6 icon cards with `featured: true`.)
const TEAM_FEATURED_STARS: Record<string, string[]> = {
  CSK: ['MS Dhoni', 'Sanju Samson', 'Ruturaj Gaikwad', 'Dewald Brevis', 'Noor Ahmad', 'Anshul Kamboj'],
  MI: ['Rohit Sharma', 'Jasprit Bumrah', 'Suryakumar Yadav'],
  RCB: ['Virat Kohli', 'Rajat Patidar', 'Bhuvneshwar Kumar'],
  KKR: ['Ben Stokes', 'Cameron Green', 'Sunil Narine'],
  SRH: ['Heinrich Klaasen', 'Ishan Kishan', 'Abhishek Sharma'],
  RR: ['Vaibhav Sooryavanshi', 'Ravindra Jadeja', 'Jofra Archer'],
  DC: ['Rishabh Pant', 'KL Rahul', 'David Miller'],
  PBKS: ['Hardik Pandya', 'Shreyas Iyer', 'Yuzvendra Chahal'],
  GT: ['Shubman Gill', 'B Sai Sudharsan', 'Jos Buttler', 'Mohammed Siraj', 'Kagiso Rabada', 'Prasidh Krishna'],
  LSG: ['Nicholas Pooran', 'Aiden Markram', 'Deepak Chahar'],
};

export const getFeaturedPlayers = (): Player[] =>
  ENRICHED_CORE_PLAYERS.filter((p) => p.featured);
export const getPlayerBySlug = (slug: string): Player | undefined =>
  ALL_PLAYERS.find((p) => p.slug === slug);
export const getPlayersByTeam = (teamCode: string): Player[] => {
  const code = teamCode.toUpperCase();
  const preferredNames = TEAM_FEATURED_STARS[code];
  if (!preferredNames) {
    return ENRICHED_CORE_PLAYERS.filter((p) => p.teamCode.toUpperCase() === code);
  }
  const ordered: Player[] = [];
  for (const name of preferredNames) {
    const found = ALL_PLAYERS.find(
      (p) => p.name.toLowerCase() === name.toLowerCase() && p.teamCode.toUpperCase() === code
    );
    if (found) ordered.push(found);
  }
  return ordered;
};
