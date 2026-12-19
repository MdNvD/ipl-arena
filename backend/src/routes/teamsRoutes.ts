import { Router } from 'express';
import { getTeamBySlug, getTeams } from '../controllers/teamsController';

export const teamsRouter = Router();

teamsRouter.get('/', getTeams);
teamsRouter.get('/:slug', getTeamBySlug);
