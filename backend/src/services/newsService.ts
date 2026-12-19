import { getPrisma, isDatabaseReady } from '../config/prisma';
import { getSeedData } from './dataStore';

export async function listNews(filters: { category?: string; search?: string } = {}) {
  let articles = getSeedData().news;

  if (await isDatabaseReady()) {
    const prisma = getPrisma()!;
    const rows = await prisma.newsArticle.findMany({
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
    });
    if (rows.length > 0) {
      articles = rows.map((a) => ({
        id: a.id,
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        content: a.content.split('\n\n'),
        category: a.category,
        author: a.author,
        publishedAt: a.publishedAt,
        readTime: a.readTime,
        thumbnailUrl: a.thumbnailUrl ?? undefined,
        thumbnailKey: a.thumbnailKey,
        externalUrl: a.externalUrl ?? undefined,
        featured: a.isFeatured,
      }));
    }
  }

  const cat = filters.category?.trim().toLowerCase();
  const q = filters.search?.trim().toLowerCase();

  return articles.filter((a) => {
    const cOk = !cat || cat === 'all' || a.category.toLowerCase() === cat;
    const qOk =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return cOk && qOk;
  });
}

export async function findNewsBySlug(slug: string) {
  const articles = await listNews();
  return articles.find((a) => a.slug === slug) ?? null;
}
