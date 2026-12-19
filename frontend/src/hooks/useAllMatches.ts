import { useQuery } from '@tanstack/react-query';
import { MATCHES } from '@/data/matches';
import type { Match } from '@/types';

/**
 * Loads the complete verified 2008–2026 IPL match archive (1,243 official matches)
 * from /data/all-matches.json while using the 21 Finals/Playoffs as placeholderData
 * so the real fetch ALWAYS executes immediately on mount.
 */
export function useAllMatches() {
  return useQuery<Match[]>({
    queryKey: ['all-ipl-matches'],
    queryFn: async () => {
      const res = await fetch('/data/all-matches.json');
      if (!res.ok) {
        throw new Error(`Failed to load match archive: HTTP ${res.status}`);
      }
      const data = (await res.json()) as Match[];
      return Array.isArray(data) && data.length > 0 ? data : MATCHES;
    },
    placeholderData: MATCHES,
    staleTime: 1000 * 60 * 30,
  });
}

export function formatCricketScore(score?: string): string {
  if (!score) return '—';
  return score.replace(/\s*all\s*out/gi, '').replace(/\/10\b/, '').trim();
}
