import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { listVideos } from '../services/videosService';

const videosQuerySchema = z.object({
  category: z.string().optional(),
});

export async function getVideos(req: Request, res: Response, next: NextFunction) {
  try {
    const { category } = videosQuerySchema.parse(req.query);
    const videos = await listVideos(category);
    res.json(videos);
  } catch (err) {
    next(err);
  }
}
