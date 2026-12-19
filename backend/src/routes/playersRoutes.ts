import { Router } from 'express';
import { getPlayerBySlug, getPlayers } from '../controllers/playersController';

export const playersRouter = Router();

playersRouter.get('/', getPlayers);
playersRouter.get('/:slug', getPlayerBySlug);
