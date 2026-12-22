import { Router } from 'express';
import { isDatabaseReady } from '../config/prisma';
import { teamsRouter } from './teamsRoutes';
import { playersRouter } from './playersRoutes';
import { matchesRouter } from './matchesRoutes';
import { statsRouter } from './statsRoutes';
import { videosRouter } from './videosRoutes';
import { newsRouter } from './newsRoutes';
import { authRouter } from './authRoutes';
import { getLiveMatchDetail } from '../controllers/matchesController';

export const apiRouter = Router();

apiRouter.get('/health', async (_req, res) => {
  const dbReady = await isDatabaseReady();
  res.json({
    status: 'ok',
    service: 'ipl-arena-backend',
    source: dbReady ? 'database' : 'local-fallback',
    timestamp: new Date().toISOString(),
  });
});

apiRouter.use('/auth', authRouter);
apiRouter.use('/teams', teamsRouter);
apiRouter.use('/players', playersRouter);
apiRouter.use('/matches', matchesRouter);
apiRouter.get('/match-detail/:matchId', getLiveMatchDetail);
apiRouter.use('/stats', statsRouter);
apiRouter.use('/videos', videosRouter);
apiRouter.use('/news', newsRouter);
