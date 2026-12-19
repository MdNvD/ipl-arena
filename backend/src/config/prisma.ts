import { PrismaClient } from '@prisma/client';
import { env } from './env';

let prismaInstance: PrismaClient | null = null;
let dbAvailableCache: { checkedAt: number; ok: boolean } | null = null;

export function getPrisma(): PrismaClient | null {
  if (!env.databaseUrl) return null;
  if (!prismaInstance) {
    prismaInstance = new PrismaClient({
      log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
    });
  }
  return prismaInstance;
}

export async function isDatabaseReady(): Promise<boolean> {
  if (!env.databaseUrl) return false;
  const now = Date.now();
  if (dbAvailableCache && now - dbAvailableCache.checkedAt < 15_000) {
    return dbAvailableCache.ok;
  }
  const client = getPrisma();
  if (!client) return false;
  try {
    await client.$queryRaw`SELECT 1`;
    dbAvailableCache = { checkedAt: now, ok: true };
    return true;
  } catch {
    dbAvailableCache = { checkedAt: now, ok: false };
    return false;
  }
}

export async function disconnectPrisma(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
  }
}
