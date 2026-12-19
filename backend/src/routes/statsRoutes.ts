import { Router } from 'express';
import { getPlayerStats, getStats, getTeamStats } from '../controllers/statsController';

export const statsRouter = Router();

statsRouter.get('/', getStats);
statsRouter.get('/players', getPlayerStats);
statsRouter.get('/teams', getTeamStats);
