import { Router } from 'express';
import { getVideos } from '../controllers/videosController';

export const videosRouter = Router();

videosRouter.get('/', getVideos);
