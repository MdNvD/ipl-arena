import { env } from '../config/env';

interface CachedEntry {
  expiresAt: number;
  payload: MatchDetailPayload;
}

export interface MatchDetailPayload {
  matchId: string;
  toss: string;
  resultString: string;
  venueLabel: string;
  dateString: string;
  matchNumberLabel: string;
  playerOfTheMatch: string;
  innings: Array<{
    label: string;
    teamName: string;
    teamCode: string;
    score: string;
    overs: string;
    runRate: string;
    extras: {
      total: number;
      wides: number;
      noBalls: number;
      legByes: number;
      byes: number;
    } | null;
    batting: Array<{
      player: string;
      role: string;
      dismissal: string;
      runs: number;
      balls: number;
      fours: number;
      sixes: number;
      strikeRate: number;
    }>;
    didNotBat: string[];
    bowling: Array<{
      player: string;
      overs: string;
      maidens: number;
      runs: number;
      wickets: number;
      economy: number;
      wides: number;
      noBalls: number;
    }>;
    fallOfWickets: Array<{
      wicket: number;
      score: string;
      over: string;
      player: string;
    }>;
    playingXI: string[];
  }>;
}

const cache = new Map<string, CachedEntry>();

function extractRSC(html: string): string {
  const chunks: string[] = [];
  const rscRegex = /self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)/g;
  let match: RegExpExecArray | null;
  while ((match = rscRegex.exec(html)) !== null) {
    try {
      chunks.push(JSON.parse(`"${match[1]}"`) as string);
    } catch {
      // Ignore unparseable chunk
    }
  }
  return chunks.join('\n');
}

function extractArray(text: string, key: string): Record<string, unknown>[] | null {
  const idx = text.indexOf(key);
  if (idx === -1) return null;
  const start = text.indexOf('[', idx);
  if (start === -1) return null;

  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (esc) {
      esc = false;
      continue;
    }
    if (ch === '\\') {
      esc = true;
      continue;
    }
    if (ch === '"') {
      inStr = !inStr;
      continue;
    }
    if (inStr) continue;
    if (ch === '[') depth += 1;
    if (ch === ']') {
      depth -= 1;
      if (depth === 0) {
        try {
          return JSON.parse(text.slice(start, i + 1)) as Record<string, unknown>[];
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function cleanScore(score: unknown): string {
  if (!score) return '';
  return String(score)
    .replace(/\s*all\s*out/gi, '')
    .replace(/\/10\b/, '')
    .trim();
}

export async function fetchLiveMatchDetail(
  matchId: string
): Promise<MatchDetailPayload | null> {
  const cached = cache.get(matchId);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const url = `https://www.iplt20.com/matches/${matchId}/match`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
  });
  if (!res.ok) return null;

  const html = await res.text();
  const rsc = extractRSC(html);
  const toss = (rsc.match(/"tossLabel":"([^"]*)"/) || [])[1] || '';
  const resultString = (rsc.match(/"resultString":"([^"]*)"/) || [])[1] || '';
  const venueLabel = (rsc.match(/"venueLabel":"([^"]*)"/) || [])[1] || '';
  const dateString = (rsc.match(/"dateString":"([^"]*)"/) || [])[1] || '';
  const matchNumberLabel = (rsc.match(/"matchNumberLabel":"([^"]*)"/) || [])[1] || '';
  const teamsArr = extractArray(rsc, '"teams":[{') || [];
  const rawInnings = (extractArray(rsc, '"innings":[{') || []).filter(
    (item) => !item.isSuperOver
  );

  const potmMatch = rsc.match(
    /"playerOfTheMatch":\{[^}]*?"firstName":"([^"]*)"[^}]*?"lastName":"([^"]*)"/
  );
  const playerOfTheMatch = potmMatch ? `${potmMatch[1]} ${potmMatch[2]}`.trim() : '';

  const innings = rawInnings.map((inn) => {
    const team = teamsArr.find((t) => String(t.id) === String(inn.teamId));
    const battingRows = Array.isArray(inn.battingRows)
      ? (inn.battingRows as Record<string, unknown>[])
      : [];
    const didNotBatRows = Array.isArray(inn.didNotBat)
      ? (inn.didNotBat as Record<string, unknown>[])
      : [];
    const bowlingRows = Array.isArray(inn.bowlingRows)
      ? (inn.bowlingRows as Record<string, unknown>[])
      : [];
    const fowRows = Array.isArray(inn.fallOfWickets)
      ? (inn.fallOfWickets as Record<string, unknown>[])
      : [];

    const batting = battingRows.map((b) => ({
      player: String(b.playerName || ''),
      role: String(b.playingRole || ''),
      dismissal: String(b.dismissalString || b.howOut || 'not out'),
      runs: Number(b.runs || 0),
      balls: Number(b.balls || 0),
      fours: Number(b.fours || 0),
      sixes: Number(b.sixes || 0),
      strikeRate: Number(b.strikeRate || 0),
    }));

    const didNotBat = didNotBatRows
      .map((p) => String(p.playerName || ''))
      .filter(Boolean);

    const bowling = bowlingRows.map((bw) => ({
      player: String(bw.playerName || ''),
      overs: String(bw.overs || '0.0'),
      maidens: Number(bw.maidens || 0),
      runs: Number(bw.runsConceded ?? bw.runs ?? 0),
      wickets: Number(bw.wickets || 0),
      economy: Number(bw.economyRate ?? bw.economy ?? 0),
      wides: Number(bw.wides || 0),
      noBalls: Number(bw.noBalls || 0),
    }));

    const fallOfWickets = fowRows.map((f) => ({
      wicket: Number(f.wicketNumber || 0),
      score: String(f.scoreAtFall || ''),
      over: String(f.over || ''),
      player: String(f.playerName || ''),
    }));

    const playingXI = [...new Set([...batting.map((b) => b.player), ...didNotBat])];
    const extrasObj =
      inn.extras && typeof inn.extras === 'object'
        ? (inn.extras as Record<string, unknown>)
        : null;

    return {
      label: String(inn.label || team?.name || 'Innings'),
      teamName: String(team?.name || inn.label || ''),
      teamCode: String(team?.abbreviation || ''),
      score: cleanScore(inn.score),
      overs: String(inn.overs || ''),
      runRate: inn.runRate ? String(inn.runRate) : '',
      extras: extrasObj
        ? {
            total: Number(extrasObj.total || 0),
            wides: Number(extrasObj.wides || 0),
            noBalls: Number(extrasObj.noBalls || 0),
            legByes: Number(extrasObj.legByes || 0),
            byes: Number(extrasObj.byes || 0),
          }
        : null,
      batting,
      didNotBat,
      bowling,
      fallOfWickets,
      playingXI,
    };
  });

  const payload: MatchDetailPayload = {
    matchId,
    toss,
    resultString,
    venueLabel,
    dateString,
    matchNumberLabel,
    playerOfTheMatch,
    innings,
  };

  if (innings.length > 0 || toss) {
    cache.set(matchId, {
      expiresAt: Date.now() + env.matchDetailCacheTtlMs,
      payload,
    });
  }

  return payload;
}
