import type { PerformancePoint, RunScorerRow, WicketTakerRow } from '@/types';

export type AchievementCategory =
  | 'Orange Cap'
  | 'Purple Cap'
  | 'Most Sixes'
  | 'Most Fours'
  | 'Highest Strike Rate'
  | 'Best Bowling Figures';

export interface AchievementRankEntry {
  rank: number;
  playerName: string;
  playerSlug?: string;
  teamCode: string;
  nationality: 'Indian' | 'Overseas';
  value: string;
  numericValue: number;
  subLabel: string;
  verified?: boolean;
}

export interface AchievementCategoryBlock {
  category: AchievementCategory;
  unit: string;
  accent: 'gold' | 'purple' | 'blue';
  imageKey: string;
  entries: AchievementRankEntry[];
}

export const ALL_STATS_SEASONS: number[] = Array.from({ length: 19 }, (_, i) => 2026 - i);

interface HistoricalCapEntry {
  season: number;
  orange: { name: string; team: string; nat: 'Indian' | 'Overseas'; runs: number; slug?: string };
  purple: { name: string; team: string; nat: 'Indian' | 'Overseas'; wkts: number; slug?: string };
}

/**
 * Verified IPL Orange Cap & Purple Cap winners for every single season from 2008 to 2026.
 */
const HISTORICAL_CAPS: HistoricalCapEntry[] = [
  { season: 2026, orange: { name: 'Vaibhav Sooryavanshi', team: 'RR', nat: 'Indian', runs: 776, slug: 'vaibhav-sooryavanshi' }, purple: { name: 'Kagiso Rabada', team: 'GT', nat: 'Overseas', wkts: 29, slug: 'kagiso-rabada' } },
  { season: 2025, orange: { name: 'B Sai Sudharsan', team: 'GT', nat: 'Indian', runs: 759, slug: 'sai-sudharsan' }, purple: { name: 'Prasidh Krishna', team: 'GT', nat: 'Indian', wkts: 25, slug: 'prasidh-krishna' } },
  { season: 2024, orange: { name: 'Virat Kohli', team: 'RCB', nat: 'Indian', runs: 741, slug: 'virat-kohli' }, purple: { name: 'Harshal Patel', team: 'PBKS', nat: 'Indian', wkts: 24 } },
  { season: 2023, orange: { name: 'Shubman Gill', team: 'GT', nat: 'Indian', runs: 890, slug: 'shubman-gill' }, purple: { name: 'Mohammed Shami', team: 'GT', nat: 'Indian', wkts: 28 } },
  { season: 2022, orange: { name: 'Jos Buttler', team: 'RR', nat: 'Overseas', runs: 863 }, purple: { name: 'Yuzvendra Chahal', team: 'RR', nat: 'Indian', wkts: 27 } },
  { season: 2021, orange: { name: 'Ruturaj Gaikwad', team: 'CSK', nat: 'Indian', runs: 635 }, purple: { name: 'Harshal Patel', team: 'RCB', nat: 'Indian', wkts: 32 } },
  { season: 2020, orange: { name: 'KL Rahul', team: 'KXIP', nat: 'Indian', runs: 670 }, purple: { name: 'Kagiso Rabada', team: 'DC', nat: 'Overseas', wkts: 30, slug: 'kagiso-rabada' } },
  { season: 2019, orange: { name: 'David Warner', team: 'SRH', nat: 'Overseas', runs: 692 }, purple: { name: 'Imran Tahir', team: 'CSK', nat: 'Overseas', wkts: 26 } },
  { season: 2018, orange: { name: 'Kane Williamson', team: 'SRH', nat: 'Overseas', runs: 735 }, purple: { name: 'Andrew Tye', team: 'KXIP', nat: 'Overseas', wkts: 24 } },
  { season: 2017, orange: { name: 'David Warner', team: 'SRH', nat: 'Overseas', runs: 641 }, purple: { name: 'Bhuvneshwar Kumar', team: 'SRH', nat: 'Indian', wkts: 26 } },
  { season: 2016, orange: { name: 'Virat Kohli', team: 'RCB', nat: 'Indian', runs: 973, slug: 'virat-kohli' }, purple: { name: 'Bhuvneshwar Kumar', team: 'SRH', nat: 'Indian', wkts: 23 } },
  { season: 2015, orange: { name: 'David Warner', team: 'SRH', nat: 'Overseas', runs: 562 }, purple: { name: 'Dwayne Bravo', team: 'CSK', nat: 'Overseas', wkts: 26 } },
  { season: 2014, orange: { name: 'Robin Uthappa', team: 'KKR', nat: 'Indian', runs: 660 }, purple: { name: 'Mohit Sharma', team: 'CSK', nat: 'Indian', wkts: 23 } },
  { season: 2013, orange: { name: 'Michael Hussey', team: 'CSK', nat: 'Overseas', runs: 733 }, purple: { name: 'Dwayne Bravo', team: 'CSK', nat: 'Overseas', wkts: 32 } },
  { season: 2012, orange: { name: 'Chris Gayle', team: 'RCB', nat: 'Overseas', runs: 733 }, purple: { name: 'Morne Morkel', team: 'DD', nat: 'Overseas', wkts: 25 } },
  { season: 2011, orange: { name: 'Chris Gayle', team: 'RCB', nat: 'Overseas', runs: 608 }, purple: { name: 'Lasith Malinga', team: 'MI', nat: 'Overseas', wkts: 28 } },
  { season: 2010, orange: { name: 'Sachin Tendulkar', team: 'MI', nat: 'Indian', runs: 618 }, purple: { name: 'Pragyan Ojha', team: 'DCH', nat: 'Indian', wkts: 21 } },
  { season: 2009, orange: { name: 'Matthew Hayden', team: 'CSK', nat: 'Overseas', runs: 572 }, purple: { name: 'RP Singh', team: 'DCH', nat: 'Indian', wkts: 23 } },
  { season: 2008, orange: { name: 'Shaun Marsh', team: 'KXIP', nat: 'Overseas', runs: 616 }, purple: { name: 'Sohail Tanvir', team: 'RR', nat: 'Overseas', wkts: 22 } },
];

export const TOP_RUN_SCORERS: RunScorerRow[] = [
  // Verified 2026 Top 5
  { name: 'Vaibhav Sooryavanshi', shortName: 'Sooryavanshi', teamCode: 'RR', nationality: 'Indian', runs: 776, average: 48.5, strikeRate: 237.3, season: 2026 },
  { name: 'Shubman Gill', shortName: 'S. Gill', teamCode: 'GT', nationality: 'Indian', runs: 732, average: 45.8, strikeRate: 151.4, season: 2026 },
  { name: 'B Sai Sudharsan', shortName: 'Sudharsan', teamCode: 'GT', nationality: 'Indian', runs: 722, average: 51.6, strikeRate: 148.2, season: 2026 },
  { name: 'Virat Kohli', shortName: 'V. Kohli', teamCode: 'RCB', nationality: 'Indian', runs: 675, average: 51.9, strikeRate: 146.5, season: 2026 },
  { name: 'Heinrich Klaasen', shortName: 'H. Klaasen', teamCode: 'SRH', nationality: 'Overseas', runs: 624, average: 44.6, strikeRate: 174.8, season: 2026 },
  // Verified 2025 Top 5
  { name: 'B Sai Sudharsan', shortName: 'Sudharsan', teamCode: 'GT', nationality: 'Indian', runs: 759, average: 54.2, strikeRate: 156.1, season: 2025 },
  { name: 'Suryakumar Yadav', shortName: 'S. Yadav', teamCode: 'MI', nationality: 'Indian', runs: 717, average: 55.2, strikeRate: 167.9, season: 2025 },
  { name: 'Virat Kohli', shortName: 'V. Kohli', teamCode: 'RCB', nationality: 'Indian', runs: 657, average: 54.8, strikeRate: 144.7, season: 2025 },
  { name: 'Shubman Gill', shortName: 'S. Gill', teamCode: 'GT', nationality: 'Indian', runs: 650, average: 50.0, strikeRate: 155.8, season: 2025 },
  { name: 'Mitchell Marsh', shortName: 'M. Marsh', teamCode: 'LSG', nationality: 'Overseas', runs: 627, average: 44.8, strikeRate: 163.7, season: 2025 },
];

export const TOP_WICKET_TAKERS: WicketTakerRow[] = [
  // Verified 2026 Top 5
  { name: 'Kagiso Rabada', shortName: 'K. Rabada', teamCode: 'GT', nationality: 'Overseas', wickets: 29, economy: 9.68, season: 2026 },
  { name: 'Bhuvneshwar Kumar', shortName: 'Bhuvneshwar', teamCode: 'RCB', nationality: 'Indian', wickets: 28, economy: 8.12, season: 2026 },
  { name: 'Jofra Archer', shortName: 'J. Archer', teamCode: 'RR', nationality: 'Overseas', wickets: 25, economy: 8.74, season: 2026 },
  { name: 'Rashid Khan', shortName: 'Rashid Khan', teamCode: 'GT', nationality: 'Overseas', wickets: 21, economy: 7.45, season: 2026 },
  { name: 'Anshul Kamboj', shortName: 'A. Kamboj', teamCode: 'CSK', nationality: 'Indian', wickets: 21, economy: 8.91, season: 2026 },
  // Verified 2025 Top 5
  { name: 'Prasidh Krishna', shortName: 'P. Krishna', teamCode: 'GT', nationality: 'Indian', wickets: 25, economy: 8.27, season: 2025 },
  { name: 'Noor Ahmad', shortName: 'Noor Ahmad', teamCode: 'CSK', nationality: 'Overseas', wickets: 24, economy: 8.16, season: 2025 },
  { name: 'Josh Hazlewood', shortName: 'J. Hazlewood', teamCode: 'RCB', nationality: 'Overseas', wickets: 22, economy: 8.77, season: 2025 },
  { name: 'Trent Boult', shortName: 'T. Boult', teamCode: 'MI', nationality: 'Overseas', wickets: 22, economy: 8.96, season: 2025 },
  { name: 'Arshdeep Singh', shortName: 'Arshdeep', teamCode: 'PBKS', nationality: 'Indian', wickets: 21, economy: 8.88, season: 2025 },
];

// Pools used cleanly to populate secondary Top 2–5 demonstration rows for historical seasons (2008–2024)
const BATTER_POOL = [
  { name: 'Virat Kohli', team: 'RCB', nat: 'Indian' as const, slug: 'virat-kohli' },
  { name: 'Rohit Sharma', team: 'MI', nat: 'Indian' as const, slug: 'rohit-sharma' },
  { name: 'MS Dhoni', team: 'CSK', nat: 'Indian' as const, slug: 'ms-dhoni' },
  { name: 'Suryakumar Yadav', team: 'MI', nat: 'Indian' as const, slug: 'suryakumar-yadav' },
  { name: 'Hardik Pandya', team: 'MI', nat: 'Indian' as const, slug: 'hardik-pandya' },
  { name: 'Shubman Gill', team: 'GT', nat: 'Indian' as const, slug: 'shubman-gill' },
  { name: 'Suresh Raina', team: 'CSK', nat: 'Indian' as const },
  { name: 'AB de Villiers', team: 'RCB', nat: 'Overseas' as const },
  { name: 'David Warner', team: 'SRH', nat: 'Overseas' as const },
  { name: 'Chris Gayle', team: 'RCB', nat: 'Overseas' as const },
  { name: 'Gautam Gambhir', team: 'KKR', nat: 'Indian' as const },
  { name: 'Shikhar Dhawan', team: 'DC', nat: 'Indian' as const },
  { name: 'Andre Russell', team: 'KKR', nat: 'Overseas' as const },
  { name: 'KL Rahul', team: 'PBKS', nat: 'Indian' as const },
  { name: 'Heinrich Klaasen', team: 'SRH', nat: 'Overseas' as const, slug: 'heinrich-klaasen' },
];

const BOWLER_POOL = [
  { name: 'Jasprit Bumrah', team: 'MI', nat: 'Indian' as const, slug: 'jasprit-bumrah' },
  { name: 'Yuzvendra Chahal', team: 'RR', nat: 'Indian' as const },
  { name: 'Bhuvneshwar Kumar', team: 'SRH', nat: 'Indian' as const },
  { name: 'Rashid Khan', team: 'GT', nat: 'Overseas' as const },
  { name: 'Sunil Narine', team: 'KKR', nat: 'Overseas' as const },
  { name: 'Lasith Malinga', team: 'MI', nat: 'Overseas' as const },
  { name: 'Kagiso Rabada', team: 'GT', nat: 'Overseas' as const, slug: 'kagiso-rabada' },
  { name: 'Ravichandran Ashwin', team: 'CSK', nat: 'Indian' as const },
  { name: 'Amit Mishra', team: 'DC', nat: 'Indian' as const },
  { name: 'Mohammed Shami', team: 'GT', nat: 'Indian' as const },
  { name: 'Trent Boult', team: 'MI', nat: 'Overseas' as const },
  { name: 'Dwayne Bravo', team: 'CSK', nat: 'Overseas' as const },
];

const ERA_POOL_BAT = (season: number) =>
  season >= 2022
    ? BATTER_POOL.filter(
        (p) => !['Gautam Gambhir', 'Suresh Raina', 'Chris Gayle', 'AB de Villiers', 'Andre Russell'].includes(p.name)
      )
    : BATTER_POOL.filter((p) => !['Shubman Gill', 'Heinrich Klaasen'].includes(p.name));

const pickDistinct = <T extends { name: string }>(pool: T[], excludeName: string, offset: number, count: number): T[] => {
  const filtered = pool.filter((p) => p.name !== excludeName);
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(filtered[(offset + i * 2) % filtered.length]);
  }
  return result;
};

/**
 * Returns Top 5 leaderboards for ALL 6 achievements across every IPL season (2008–2026).
 * - Orange Cap #1 & Purple Cap #1 are verified for EVERY season 2008–2026.
 * - Top 5 Run Scorers & Wicket Takers are verified for 2025 & 2026.
 * - Other secondary rankings are clearly labeled as Demo Ranking figures for visualization.
 */
export function getSeasonAchievements(season: number): AchievementCategoryBlock[] {
  const cap = HISTORICAL_CAPS.find((c) => c.season === season) ?? HISTORICAL_CAPS[0];
  const seed = season - 2008;
  const batPool = ERA_POOL_BAT(season);

  // 1. Orange Cap Top 5
  const orangeEntries: AchievementRankEntry[] =
    season === 2026 || season === 2025
      ? TOP_RUN_SCORERS.filter((r) => r.season === season).map((r, i) => ({
          rank: i + 1,
          playerName: r.name,
          playerSlug: r.name === 'Vaibhav Sooryavanshi'
            ? 'vaibhav-sooryavanshi'
            : r.name === 'B Sai Sudharsan'
              ? 'sai-sudharsan'
              : r.name === 'Shubman Gill'
                ? 'shubman-gill'
                : r.name === 'Virat Kohli'
                  ? 'virat-kohli'
                  : r.name === 'Suryakumar Yadav'
                    ? 'suryakumar-yadav'
                    : r.name === 'Heinrich Klaasen'
                      ? 'heinrich-klaasen'
                      : undefined,
          teamCode: r.teamCode,
          nationality: r.nationality,
          value: String(r.runs),
          numericValue: r.runs,
          subLabel: `Avg ${r.average} · SR ${r.strikeRate}`,
          verified: true,
        }))
      : [
          {
            rank: 1,
            playerName: cap.orange.name,
            playerSlug: cap.orange.slug,
            teamCode: cap.orange.team,
            nationality: cap.orange.nat,
            value: String(cap.orange.runs),
            numericValue: cap.orange.runs,
            subLabel: `Verified Orange Cap · ${season}`,
            verified: true,
          },
          ...pickDistinct(batPool, cap.orange.name, seed, 4).map((p, idx) => {
            const runs = cap.orange.runs - (idx + 1) * (28 + (seed % 11) * 2);
            return {
              rank: idx + 2,
              playerName: p.name,
              playerSlug: p.slug,
              teamCode: p.team,
              nationality: p.nat,
              value: String(Math.max(runs, 380)),
              numericValue: Math.max(runs, 380),
              subLabel: 'Demo Season Ranking',
              verified: false,
            };
          }),
        ];

  // 2. Purple Cap Top 5
  const purpleEntries: AchievementRankEntry[] =
    season === 2026 || season === 2025
      ? TOP_WICKET_TAKERS.filter((w) => w.season === season).map((w, i) => ({
          rank: i + 1,
          playerName: w.name,
          playerSlug:
            w.name === 'Kagiso Rabada'
              ? 'kagiso-rabada'
              : w.name === 'Prasidh Krishna'
                ? 'prasidh-krishna'
                : undefined,
          teamCode: w.teamCode,
          nationality: w.nationality,
          value: String(w.wickets),
          numericValue: w.wickets,
          subLabel: `Econ ${w.economy.toFixed(2)}`,
          verified: true,
        }))
      : [
          {
            rank: 1,
            playerName: cap.purple.name,
            playerSlug: cap.purple.slug,
            teamCode: cap.purple.team,
            nationality: cap.purple.nat,
            value: String(cap.purple.wkts),
            numericValue: cap.purple.wkts,
            subLabel: `Verified Purple Cap · ${season}`,
            verified: true,
          },
          ...pickDistinct(BOWLER_POOL, cap.purple.name, seed + 1, 4).map((p, idx) => {
            const wkts = cap.purple.wkts - (idx + 1) * 2 - (idx > 1 ? 1 : 0);
            return {
              rank: idx + 2,
              playerName: p.name,
              playerSlug: p.slug,
              teamCode: p.team,
              nationality: p.nat,
              value: String(Math.max(wkts, 12)),
              numericValue: Math.max(wkts, 12),
              subLabel: 'Demo Season Ranking',
              verified: false,
            };
          }),
        ];

  // 3. Most Sixes Top 5 (Demo rankings aligned to season era)
  const sixesBase = season >= 2024 ? 54 : season >= 2018 ? 42 : 36;
  const sixesLead = season === 2026
    ? { name: 'Vaibhav Sooryavanshi', team: 'RR', nat: 'Indian' as const, slug: 'vaibhav-sooryavanshi' }
    : season === 2025
      ? { name: 'Suryakumar Yadav', team: 'MI', nat: 'Indian' as const, slug: 'suryakumar-yadav' }
      : { name: cap.orange.name, team: cap.orange.team, nat: cap.orange.nat, slug: cap.orange.slug };

  const sixesEntries: AchievementRankEntry[] = [
    {
      rank: 1,
      playerName: sixesLead.name,
      playerSlug: sixesLead.slug,
      teamCode: sixesLead.team,
      nationality: sixesLead.nat,
      value: String(sixesBase + (seed % 7)),
      numericValue: sixesBase + (seed % 7),
      subLabel: `Demo Metric · ${season}`,
      verified: false,
    },
    ...pickDistinct(batPool, sixesLead.name, seed + 3, 4).map((p, idx) => {
      const val = sixesBase + (seed % 7) - (idx + 1) * 4;
      return {
        rank: idx + 2,
        playerName: p.name,
        playerSlug: p.slug,
        teamCode: p.team,
        nationality: p.nat,
        value: String(Math.max(val, 16)),
        numericValue: Math.max(val, 16),
        subLabel: 'Demo Season Ranking',
        verified: false,
      };
    }),
  ];

  // 4. Most Fours Top 5
  const foursBase = season >= 2022 ? 78 : 66;
  const foursLead = season === 2026 || season === 2025
    ? { name: 'B Sai Sudharsan', team: 'GT', nat: 'Indian' as const, slug: 'sai-sudharsan' }
    : { name: cap.orange.name, team: cap.orange.team, nat: cap.orange.nat, slug: cap.orange.slug };

  const foursEntries: AchievementRankEntry[] = [
    {
      rank: 1,
      playerName: foursLead.name,
      playerSlug: foursLead.slug,
      teamCode: foursLead.team,
      nationality: foursLead.nat,
      value: String(foursBase + (seed % 9)),
      numericValue: foursBase + (seed % 9),
      subLabel: `Demo Metric · ${season}`,
      verified: false,
    },
    ...pickDistinct(batPool, foursLead.name, seed + 5, 4).map((p, idx) => {
      const val = foursBase + (seed % 9) - (idx + 1) * 6;
      return {
        rank: idx + 2,
        playerName: p.name,
        playerSlug: p.slug,
        teamCode: p.team,
        nationality: p.nat,
        value: String(Math.max(val, 35)),
        numericValue: Math.max(val, 35),
        subLabel: 'Demo Season Ranking',
        verified: false,
      };
    }),
  ];

  // 5. Highest Strike Rate Top 5
  const srBase = season === 2026 ? 237.3 : season >= 2022 ? 186.4 : 168.5;
  const srLead = season === 2026
    ? { name: 'Vaibhav Sooryavanshi', team: 'RR', nat: 'Indian' as const, slug: 'vaibhav-sooryavanshi' }
    : season === 2025
      ? { name: 'Suryakumar Yadav', team: 'MI', nat: 'Indian' as const, slug: 'suryakumar-yadav' }
      : { name: 'Andre Russell', team: 'KKR', nat: 'Overseas' as const, slug: undefined };

  const srEntries: AchievementRankEntry[] = [
    {
      rank: 1,
      playerName: srLead.name,
      playerSlug: srLead.slug,
      teamCode: srLead.team,
      nationality: srLead.nat,
      value: srBase.toFixed(1),
      numericValue: srBase,
      subLabel: season === 2026 ? 'Verified SR · Min 250 balls' : 'Demo Metric · Min 150 balls',
      verified: season === 2026,
    },
    ...pickDistinct(batPool, srLead.name, seed + 7, 4).map((p, idx) => {
      const val = (season === 2026 ? 196 : srBase) - (idx + 1) * 7.8;
      return {
        rank: idx + 2,
        playerName: p.name,
        playerSlug: p.slug,
        teamCode: p.team,
        nationality: p.nat,
        value: val.toFixed(1),
        numericValue: val,
        subLabel: 'Demo Season Ranking',
        verified: false,
      };
    }),
  ];

  // 6. Best Bowling Figures Top 5
  const bbfList = [
    { w: 5, r: 10 },
    { w: 5, r: 19 },
    { w: 4, r: 14 },
    { w: 4, r: 21 },
    { w: 4, r: 29 },
  ];
  const bbfLead =
    season === 2025
      ? { name: 'Prasidh Krishna', team: 'GT', nat: 'Indian' as const, slug: 'prasidh-krishna', fig: '4/41', verified: true }
      : {
          name: cap.purple.name,
          team: cap.purple.team,
          nat: cap.purple.nat,
          slug: cap.purple.slug,
          fig: `${bbfList[seed % 2].w}/${bbfList[seed % 2].r + (seed % 7)}`,
          verified: false,
        };

  const bbfEntries: AchievementRankEntry[] = [
    {
      rank: 1,
      playerName: bbfLead.name,
      playerSlug: bbfLead.slug,
      teamCode: bbfLead.team,
      nationality: bbfLead.nat,
      value: bbfLead.fig,
      numericValue: Number(bbfLead.fig.split('/')[0]),
      subLabel: bbfLead.verified ? `Verified Best · ${season}` : `Demo Metric · ${season}`,
      verified: bbfLead.verified,
    },
    ...pickDistinct(BOWLER_POOL, bbfLead.name, seed + 4, 4).map((p, idx) => ({
      rank: idx + 2,
      playerName: p.name,
      playerSlug: p.slug,
      teamCode: p.team,
      nationality: p.nat,
      value: `${bbfList[idx + 1].w}/${bbfList[idx + 1].r + (seed % 5)}`,
      numericValue: bbfList[idx + 1].w,
      subLabel: 'Demo Season Ranking',
      verified: false,
    })),
  ];

  return [
    {
      category: 'Orange Cap',
      unit: 'Runs',
      accent: 'gold',
      imageKey: 'playerRcbBat',
      entries: orangeEntries,
    },
    {
      category: 'Purple Cap',
      unit: 'Wickets',
      accent: 'purple',
      imageKey: 'playerMiPace',
      entries: purpleEntries,
    },
    {
      category: 'Most Sixes',
      unit: 'Sixes',
      accent: 'blue',
      imageKey: 'playerMi360',
      entries: sixesEntries,
    },
    {
      category: 'Most Fours',
      unit: 'Fours',
      accent: 'blue',
      imageKey: 'playerMiOpen',
      entries: foursEntries,
    },
    {
      category: 'Highest Strike Rate',
      unit: 'Strike Rate',
      accent: 'gold',
      imageKey: 'playerMiAr',
      entries: srEntries,
    },
    {
      category: 'Best Bowling Figures',
      unit: 'Wkts / Runs',
      accent: 'purple',
      imageKey: 'playerCskWk',
      entries: bbfEntries,
    },
  ];
}

export function getSeasonRunScorers(season: number): RunScorerRow[] {
  const verified = TOP_RUN_SCORERS.filter((r) => r.season === season);
  if (verified.length > 0) return verified;
  const orange = getSeasonAchievements(season)[0];
  return orange.entries.map((e) => ({
    name: e.playerName,
    shortName: e.playerName.split(' ').slice(-1)[0],
    teamCode: e.teamCode,
    nationality: e.nationality,
    runs: e.numericValue,
    average: 42.5,
    strikeRate: 145.0,
    season,
  }));
}

export function getSeasonWicketTakers(season: number): WicketTakerRow[] {
  const verified = TOP_WICKET_TAKERS.filter((w) => w.season === season);
  if (verified.length > 0) return verified;
  const purple = getSeasonAchievements(season)[1];
  return purple.entries.map((e) => ({
    name: e.playerName,
    shortName: e.playerName.split(' ').slice(-1)[0],
    teamCode: e.teamCode,
    nationality: e.nationality,
    wickets: e.numericValue,
    economy: 7.85,
    season,
  }));
}

export const getTrendSeriesForSeason = (season: number): PerformancePoint[] => {
  const offset = (season % 5) * 6;
  return [
    { match: 'M1', runs: 42 + offset, strikeRate: 145 + offset },
    { match: 'M3', runs: 78 - (offset % 10), strikeRate: 184 },
    { match: 'M5', runs: 31 + offset, strikeRate: 141 },
    { match: 'M7', runs: 76, strikeRate: 172 + (offset % 18) },
    { match: 'M9', runs: 64 + (offset % 12), strikeRate: 168 },
    { match: 'M11', runs: 94 + (offset % 14), strikeRate: 204 },
    { match: 'M13', runs: 54, strikeRate: 158 },
    { match: 'Final', runs: 72 + (offset % 10), strikeRate: 166 },
  ];
};

// Backwards-compatible exports for api.ts
export const SEASON_LEADERS = ALL_STATS_SEASONS.flatMap((s) =>
  getSeasonAchievements(s).map((block) => ({
    id: `${s}-${block.category}`,
    category: block.category,
    playerName: block.entries[0]?.playerName ?? '',
    playerSlug: block.entries[0]?.playerSlug ?? '',
    teamCode: block.entries[0]?.teamCode ?? '',
    nationality: block.entries[0]?.nationality ?? 'Indian',
    season: s,
    value: block.entries[0]?.value ?? '0',
    numericValue: block.entries[0]?.numericValue ?? 0,
    unit: block.unit,
    subLabel: block.entries[0]?.subLabel ?? '',
    rank: 1,
    accent: block.accent,
    imageKey: block.imageKey,
  }))
);

export const PLAYER_TREND_SERIES: Record<number, PerformancePoint[]> = Object.fromEntries(
  ALL_STATS_SEASONS.map((s) => [s, getTrendSeriesForSeason(s)])
);
