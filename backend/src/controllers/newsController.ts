import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { HttpError } from '../middleware/errorHandler';
import { findNewsBySlug, listNews } from '../services/newsService';

const newsQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
});

export async function getNews(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = newsQuerySchema.parse(req.query);
    const articles = await listNews(filters);
    res.json(articles);
  } catch (err) {
    next(err);
  }
}

export async function getNewsBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const article = await findNewsBySlug(req.params.slug);
    if (!article) throw new HttpError(404, `News article "${req.params.slug}" not found`);
    res.json(article);
  } catch (err) {
    next(err);
  }
}
