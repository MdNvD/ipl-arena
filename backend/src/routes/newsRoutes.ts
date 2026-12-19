import { Router } from 'express';
import { getNews, getNewsBySlug } from '../controllers/newsController';

export const newsRouter = Router();

newsRouter.get('/', getNews);
newsRouter.get('/:slug', getNewsBySlug);
