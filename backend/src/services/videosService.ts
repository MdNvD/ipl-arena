import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getSeedData } from './dataStore';

export async function listVideos(category?: string) {
  let videos = getSeedData().videos;

  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.video.findMany({
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
    });
    if (rows.length > 0) {
      videos = rows.map((v) => ({
        id: v.id,
        slug: v.id,
        title: v.title,
        description: v.description,
        category: v.category,
        duration: v.duration,
        publishedAt: v.publishedAt,
        views: v.views,
        thumbnailUrl: v.thumbnailUrl ?? undefined,
        thumbnailKey: v.thumbnailKey,
        externalUrl: v.externalUrl,
        featured: v.isFeatured,
      }));
    }
  }

  const cat = category?.trim().toLowerCase();
  if (!cat || cat === 'all') return videos;
  return videos.filter((v) => v.category.toLowerCase() === cat);
}
