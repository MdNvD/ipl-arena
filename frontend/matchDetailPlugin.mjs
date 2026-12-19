const cache = new Map();

function extractRSC(html) {
  const chunks = [];
  const rscRegex = /self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)/g;
  let m;
  while ((m = rscRegex.exec(html)) !== null) {
    try {
      chunks.push(JSON.parse(`"${m[1]}"`));
    } catch {
      // ignore unparseable chunk
    }
  }
  return chunks.join('\n');
}

function extractArray(text, key) {
  const idx = text.indexOf(key);
  if (idx === -1) return null;
  const start = text.indexOf('[', idx);
  if (start === -1) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < text.length; i++) {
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
    if (ch === '[') depth++;
    if (ch === ']') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(text.slice(start, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function cleanScore(score) {
  if (!score) return '';
  return String(score)
    .replace(/\s*all\s*out/gi, '')
    .replace(/\/10\b/, '')
    .trim();
}

async function fetchMatchDetail(matchId) {
  if (cache.has(matchId)) return cache.get(matchId);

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
  const rawInnings = (extractArray(rsc, '"innings":[{') || []).filter((i) => !i.isSuperOver);

  const potmMatch = rsc.match(
    /"playerOfTheMatch":\{[^}]*?"firstName":"([^"]*)"[^}]*?"lastName":"([^"]*)"/
  );
  const playerOfTheMatch = potmMatch ? `${potmMatch[1]} ${potmMatch[2]}`.trim() : '';

  const innings = rawInnings.map((inn) => {
    const team = teamsArr.find((t) => String(t.id) === String(inn.teamId));
    const batting = (inn.battingRows || []).map((b) => ({
      player: b.playerName,
      role: b.playingRole || '',
      dismissal: b.dismissalString || b.howOut || 'not out',
      runs: Number(b.runs || 0),
      balls: Number(b.balls || 0),
      fours: Number(b.fours || 0),
      sixes: Number(b.sixes || 0),
      strikeRate: Number(b.strikeRate || 0),
    }));
    const didNotBat = (inn.didNotBat || []).map((p) => p.playerName).filter(Boolean);
    const bowling = (inn.bowlingRows || []).map((bw) => ({
      player: bw.playerName,
      overs: String(bw.overs || '0.0'),
      maidens: Number(bw.maidens || 0),
      runs: Number(bw.runsConceded ?? bw.runs ?? 0),
      wickets: Number(bw.wickets || 0),
      economy: Number(bw.economyRate ?? bw.economy ?? 0),
      wides: Number(bw.wides || 0),
      noBalls: Number(bw.noBalls || 0),
    }));
    const fallOfWickets = (inn.fallOfWickets || []).map((f) => ({
      wicket: f.wicketNumber,
      score: String(f.scoreAtFall || ''),
      over: String(f.over || ''),
      player: f.playerName || '',
    }));
    const playingXI = [...new Set([...batting.map((b) => b.player), ...didNotBat])];

    return {
      label: inn.label || team?.name || 'Innings',
      teamName: team?.name || inn.label || '',
      teamCode: team?.abbreviation || '',
      score: cleanScore(inn.score),
      overs: String(inn.overs || ''),
      runRate: inn.runRate ? String(inn.runRate) : '',
      extras:
        inn.extras && typeof inn.extras === 'object'
          ? {
              total: Number(inn.extras.total || 0),
              wides: Number(inn.extras.wides || 0),
              noBalls: Number(inn.extras.noBalls || 0),
              legByes: Number(inn.extras.legByes || 0),
              byes: Number(inn.extras.byes || 0),
            }
          : null,
      batting,
      didNotBat,
      bowling,
      fallOfWickets,
      playingXI,
    };
  });

  const payload = {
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
    cache.set(matchId, payload);
  }
  return payload;
}

export function matchDetailApiPlugin() {
  return {
    name: 'ipl-match-detail-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/match-detail/')) {
          return next();
        }
        const matchId = req.url.replace('/api/match-detail/', '').split('?')[0].trim();
        if (!matchId || !/^[a-zA-Z0-9-]+$/.test(matchId)) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid match ID' }));
          return;
        }
        try {
          const data = await fetchMatchDetail(matchId);
          res.setHeader('Content-Type', 'application/json');
          if (!data) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Match detail not found' }));
            return;
          }
          res.end(JSON.stringify(data));
        } catch {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Upstream fetch failed' }));
        }
      });
    },
  };
}
