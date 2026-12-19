import { Router } from 'express';
import { getMatchById, getMatches } from '../controllers/matchesController';

export const matchesRouter = Router();

matchesRouter.get('/', getMatches);
matchesRouter.get('/:id', getMatchById);
