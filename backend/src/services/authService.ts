import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { AuthProvider } from '../../node_modules/.prisma/client';
import { env } from '../config/env';
import { getPrisma, isDatabaseReady } from '../config/prisma';
import { HttpError } from '../middleware/errorHandler';
import { sendPasswordResetEmail } from './emailService';

const BCRYPT_ROUNDS = 12;
const RESET_TTL_MS = 60 * 60 * 1000; // 1 hour

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  provider: 'LOCAL' | 'GOOGLE' | 'FACEBOOK' | 'GITHUB';
  emailVerified: boolean;
  createdAt: Date;
}

function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function generateOpaqueToken(): string {
  return crypto.randomBytes(32).toString('base64url');
}

function toPublicUser(user: {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  provider: AuthProvider;
  emailVerified: boolean;
  createdAt: Date;
}): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    provider: user.provider,
    emailVerified: user.emailVerified,
    createdAt: user.createdAt,
  };
}

async function requireDb() {
  if (!(await isDatabaseReady())) {
    throw new HttpError(
      503,
      'Authentication requires a connected PostgreSQL database. Please try again shortly.'
    );
  }
  const prisma = getPrisma();
  if (!prisma) {
    throw new HttpError(503, 'Database client is unavailable.');
  }
  return prisma;
}

export async function createSession(
  userId: string,
  meta: { userAgent?: string; ipAddress?: string }
): Promise<{ token: string; expiresAt: Date }> {
  const prisma = await requireDb();
  const token = generateOpaqueToken();
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + env.sessionTtlDays * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      userAgent: meta.userAgent?.slice(0, 255) || null,
      ipAddress: meta.ipAddress?.slice(0, 64) || null,
      expiresAt,
    },
  });

  return { token, expiresAt };
}

export async function getUserBySessionToken(
  rawToken: string | undefined
): Promise<PublicUser | null> {
  if (!rawToken || !(await isDatabaseReady())) return null;
  const prisma = getPrisma();
  if (!prisma) return null;

  const tokenHash = hashToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session) return null;
  if (session.expiresAt <= new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  return toPublicUser(session.user);
}

export async function revokeSession(rawToken: string | undefined): Promise<void> {
  if (!rawToken || !(await isDatabaseReady())) return;
  const prisma = getPrisma();
  if (!prisma) return;
  const tokenHash = hashToken(rawToken);
  await prisma.session.deleteMany({ where: { tokenHash } });
}

export async function registerWithEmail(input: {
  name: string;
  email: string;
  password: string;
}): Promise<PublicUser> {
  const prisma = await requireDb();
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new HttpError(409, 'An account with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      provider: AuthProvider.LOCAL,
      emailVerified: false,
    },
  });

  return toPublicUser(user);
}

export async function loginWithEmail(input: {
  email: string;
  password: string;
}): Promise<PublicUser> {
  const prisma = await requireDb();
  const email = input.email.trim().toLowerCase();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) {
    if (user && !user.passwordHash && user.provider !== AuthProvider.LOCAL) {
      const label = user.provider === AuthProvider.GOOGLE ? 'Google' : 'Facebook';
      throw new HttpError(
        401,
        `This account uses ${label} sign-in. Please continue with ${label} or reset your password.`
      );
    }
    throw new HttpError(401, 'Invalid email or password.');
  }

  const match = await bcrypt.compare(input.password, user.passwordHash);
  if (!match) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  return toPublicUser(user);
}

export async function upsertOAuthUser(input: {
  provider: 'GOOGLE' | 'FACEBOOK' | 'GITHUB';
  providerId: string;
  email: string;
  name: string;
  avatarUrl?: string | null;
  emailVerified?: boolean;
}): Promise<PublicUser> {
  const prisma = await requireDb();
  const email = input.email.trim().toLowerCase();
  const providerEnum =
    input.provider === 'GOOGLE'
      ? AuthProvider.GOOGLE
      : input.provider === 'GITHUB'
        ? AuthProvider.GITHUB
        : AuthProvider.FACEBOOK;

  const byProvider = await prisma.user.findUnique({
    where: {
      provider_providerId: {
        provider: providerEnum,
        providerId: input.providerId,
      },
    },
  });

  if (byProvider) {
    const updated = await prisma.user.update({
      where: { id: byProvider.id },
      data: {
        name: input.name || byProvider.name,
        avatarUrl: input.avatarUrl ?? byProvider.avatarUrl,
        emailVerified: Boolean(input.emailVerified || byProvider.emailVerified),
      },
    });
    return toPublicUser(updated);
  }

  const byEmail = await prisma.user.findUnique({ where: { email } });
  if (byEmail) {
    const linked = await prisma.user.update({
      where: { id: byEmail.id },
      data: {
        avatarUrl: byEmail.avatarUrl || input.avatarUrl || null,
        emailVerified: Boolean(byEmail.emailVerified || input.emailVerified),
      },
    });
    return toPublicUser(linked);
  }

  const created = await prisma.user.create({
    data: {
      name: input.name.trim() || 'IPL Arena Member',
      email,
      avatarUrl: input.avatarUrl ?? null,
      provider: providerEnum,
      providerId: input.providerId,
      emailVerified: Boolean(input.emailVerified),
    },
  });

  return toPublicUser(created);
}

export async function requestPasswordReset(emailRaw: string): Promise<void> {
  const prisma = await requireDb();
  const email = emailRaw.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  // Return silently when account doesn't exist to avoid email enumeration
  if (!user) return;

  // Invalidate any previous unused reset tokens for this user
  await prisma.passwordResetToken.updateMany({
    where: { userId: user.id, usedAt: null },
    data: { usedAt: new Date() },
  });

  const rawToken = generateOpaqueToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + RESET_TTL_MS);

  await prisma.passwordResetToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt,
    },
  });

  const resetUrl = `${env.appUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;
  await sendPasswordResetEmail(user.email, user.name, resetUrl);
}

export async function resetPasswordWithToken(input: {
  token: string;
  password: string;
}): Promise<void> {
  const prisma = await requireDb();
  const tokenHash = hashToken(input.token.trim());

  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });

  if (!record || record.usedAt || record.expiresAt <= new Date()) {
    throw new HttpError(
      400,
      'This password reset link is invalid or has expired. Please request a new one.'
    );
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
    // Revoke all existing sessions after password reset
    prisma.session.deleteMany({
      where: { userId: record.userId },
    }),
  ]);
}
