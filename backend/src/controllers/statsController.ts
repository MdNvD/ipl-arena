import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import {
  getPlayerStatsLeaderboard,
  getStatsSummary,
  getTeamStatsComparison,
} from '../services/statsService';

const statsQuerySchema = z.object({
  season: z.coerce.number().int().min(2008).max(2026).optional(),
});

export async function getStats(req: Request, res: Response, next: NextFunction) {
  try {
    const { season } = statsQuerySchema.parse(req.query);
    const summary = await getStatsSummary(season);
    res.json(summary);
  } catch (err) {
    next(err);
  }
}

export async function getPlayerStats(_req: Request, res: Response, next: NextFunction) {
  try {
    const leaderboard = await getPlayerStatsLeaderboard();
    res.json(leaderboard);
  } catch (err) {
    next(err);
  }
}

export async function getTeamStats(_req: Request, res: Response, next: NextFunction) {
  try {
    const teams = await getTeamStatsComparison();
    res.json(teams);
  } catch (err) {
    next(err);
  }
}
