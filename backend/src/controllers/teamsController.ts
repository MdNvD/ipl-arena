import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../middleware/errorHandler';
import { findTeamBySlug, listTeams } from '../services/teamsService';

export async function getTeams(_req: Request, res: Response, next: NextFunction) {
  try {
    const teams = await listTeams();
    res.json(teams);
  } catch (err) {
    next(err);
  }
}

export async function getTeamBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const team = await findTeamBySlug(req.params.slug);
    if (!team) throw new HttpError(404, `Team "${req.params.slug}" not found`);
    res.json(team);
  } catch (err) {
    next(err);
  }
}
