import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { HttpError } from '../middleware/errorHandler';
import { findPlayerBySlug, listPlayers } from '../services/playersService';

const playerQuerySchema = z.object({
  team: z.string().optional(),
  role: z.string().optional(),
  nationality: z.string().optional(),
  search: z.string().optional(),
});

export async function getPlayers(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = playerQuerySchema.parse(req.query);
    const players = await listPlayers(filters);
    res.json(players);
  } catch (err) {
    next(err);
  }
}

export async function getPlayerBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const player = await findPlayerBySlug(req.params.slug);
    if (!player) throw new HttpError(404, `Player "${req.params.slug}" not found`);
    res.json(player);
  } catch (err) {
    next(err);
  }
}
