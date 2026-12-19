import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { HttpError } from '../middleware/errorHandler';
import { findMatchById, listMatches } from '../services/matchesService';
import { fetchLiveMatchDetail } from '../services/liveMatchService';

const matchesQuerySchema = z.object({
  season: z.coerce.number().int().min(2008).max(2027).optional(),
  team: z.string().optional(),
  status: z.enum(['LIVE', 'UPCOMING', 'COMPLETED']).optional(),
  search: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(1500).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

export async function getMatches(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = matchesQuerySchema.parse(req.query);
    const result = await listMatches(filters);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getMatchById(req: Request, res: Response, next: NextFunction) {
  try {
    const match = await findMatchById(req.params.id);
    if (!match) throw new HttpError(404, `Match "${req.params.id}" not found`);
    res.json(match);
  } catch (err) {
    next(err);
  }
}

export async function getLiveMatchDetail(req: Request, res: Response, next: NextFunction) {
  try {
    const matchId = req.params.matchId?.trim();
    if (!matchId || !/^[a-zA-Z0-9-]+$/.test(matchId)) {
      throw new HttpError(400, 'Invalid match ID format');
    }
    const detail = await fetchLiveMatchDetail(matchId);
    if (!detail) {
      throw new HttpError(404, `Live scorecard unavailable for match "${matchId}"`);
    }
    res.json(detail);
  } catch (err) {
    next(err);
  }
}
