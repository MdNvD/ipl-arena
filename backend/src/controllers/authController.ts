import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import {
  env,
  isEmailResetConfigured,
  isFacebookOAuthConfigured,
  isGitHubOAuthConfigured,
  isGoogleOAuthConfigured,
} from '../config/env';
import { HttpError } from '../middleware/errorHandler';
import {
  createSession,
  getUserBySessionToken,
  loginWithEmail,
  registerWithEmail,
  requestPasswordReset,
  resetPasswordWithToken,
  revokeSession,
  upsertOAuthUser,
} from '../services/authService';

const OAUTH_STATE_COOKIE = 'ipl_arena_oauth_state';

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long.')
  .max(128, 'Password is too long.')
  .regex(/[A-Za-z]/, 'Password must include at least one letter.')
  .regex(/\d/, 'Password must include at least one number.');

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  password: passwordSchema,
});

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Please enter your password.'),
});

const forgotSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

const resetSchema = z.object({
  token: z.string().min(10, 'Reset token is missing or invalid.'),
  password: passwordSchema,
});

function setSessionCookie(res: Response, token: string, expiresAt: Date): void {
  res.cookie(env.sessionCookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    expires: expiresAt,
    path: '/',
  });
}

function clearSessionCookie(res: Response): void {
  res.clearCookie(env.sessionCookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    path: '/',
  });
}

function setOAuthStateCookie(res: Response, state: string): void {
  res.cookie(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    maxAge: 10 * 60 * 1000,
    path: '/',
  });
}

function verifyOAuthState(req: Request, res: Response, returnedState: string): boolean {
  const cookieState = req.cookies?.[OAUTH_STATE_COOKIE] as string | undefined;
  res.clearCookie(OAUTH_STATE_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    path: '/',
  });
  if (!cookieState || !returnedState) return false;
  const a = Buffer.from(cookieState);
  const b = Buffer.from(returnedState);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function getRequestMeta(req: Request) {
  return {
    userAgent: req.headers['user-agent'],
    ipAddress: req.ip,
  };
}

export function getAuthProviders(_req: Request, res: Response): void {
  res.json({
    google: isGoogleOAuthConfigured,
    facebook: isFacebookOAuthConfigured,
    github: isGitHubOAuthConfigured,
    emailResetConfigured: isEmailResetConfigured,
  });
}

export async function getCurrentUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = req.cookies?.[env.sessionCookieName] as string | undefined;
    const user = await getUserBySessionToken(token);
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = registerSchema.parse(req.body);
    const user = await registerWithEmail(parsed);
    const session = await createSession(user.id, getRequestMeta(req));
    setSessionCookie(res, session.token, session.expiresAt);
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = loginSchema.parse(req.body);
    const user = await loginWithEmail(parsed);
    const session = await createSession(user.id, getRequestMeta(req));
    setSessionCookie(res, session.token, session.expiresAt);
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = req.cookies?.[env.sessionCookieName] as string | undefined;
    await revokeSession(token);
    clearSessionCookie(res);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email } = forgotSchema.parse(req.body);
    await requestPasswordReset(email);
    res.json({
      ok: true,
      message:
        'If an account exists for that email, a password reset link has been sent.',
    });
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = resetSchema.parse(req.body);
    await resetPasswordWithToken(parsed);
    clearSessionCookie(res);
    res.json({
      ok: true,
      message: 'Your password has been updated. Please sign in with your new password.',
    });
  } catch (err) {
    next(err);
  }
}

export function startGoogleOAuth(_req: Request, res: Response, next: NextFunction): void {
  if (!isGoogleOAuthConfigured) {
    next(
      new HttpError(
        503,
        'Google sign-in is not configured on this server yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.'
      )
    );
    return;
  }

  const state = crypto.randomBytes(24).toString('hex');
  setOAuthStateCookie(res, state);

  const redirectUri = `${env.apiPublicUrl}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: env.google.clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });

  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}

export async function handleGoogleCallback(req: Request, res: Response): Promise<void> {
  const errorRedirect = (msg: string) =>
    res.redirect(`${env.appUrl}/auth?error=${encodeURIComponent(msg)}`);

  if (!isGoogleOAuthConfigured) {
    errorRedirect('Google sign-in is not configured.');
    return;
  }

  const code = String(req.query.code || '');
  const state = String(req.query.state || '');

  if (!code || !verifyOAuthState(req, res, state)) {
    errorRedirect('Google sign-in could not be verified. Please try again.');
    return;
  }

  try {
    const redirectUri = `${env.apiPublicUrl}/api/auth/google/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: env.google.clientId,
        client_secret: env.google.clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      errorRedirect('Google sign-in failed while exchanging authorization code.');
      return;
    }

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      errorRedirect('Google sign-in did not return an access token.');
      return;
    }

    const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });

    if (!profileRes.ok) {
      errorRedirect('Could not fetch your Google profile.');
      return;
    }

    const profile = (await profileRes.json()) as {
      sub?: string;
      email?: string;
      name?: string;
      picture?: string;
      email_verified?: boolean;
    };

    if (!profile.sub || !profile.email) {
      errorRedirect('Google account did not provide an email address.');
      return;
    }

    const user = await upsertOAuthUser({
      provider: 'GOOGLE',
      providerId: profile.sub,
      email: profile.email,
      name: profile.name || profile.email.split('@')[0],
      avatarUrl: profile.picture || null,
      emailVerified: Boolean(profile.email_verified),
    });

    const session = await createSession(user.id, getRequestMeta(req));
    setSessionCookie(res, session.token, session.expiresAt);
    res.redirect(`${env.appUrl}/`);
  } catch (err) {
    console.error('[Google OAuth Error]', err);
    errorRedirect('Something went wrong during Google sign-in.');
  }
}

export function startFacebookOAuth(_req: Request, res: Response, next: NextFunction): void {
  if (!isFacebookOAuthConfigured) {
    next(
      new HttpError(
        503,
        'Facebook sign-in is not configured on this server yet. Add FACEBOOK_APP_ID and FACEBOOK_APP_SECRET.'
      )
    );
    return;
  }

  const state = crypto.randomBytes(24).toString('hex');
  setOAuthStateCookie(res, state);

  const redirectUri = `${env.apiPublicUrl}/api/auth/facebook/callback`;
  const params = new URLSearchParams({
    client_id: env.facebook.appId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'email,public_profile',
    state,
  });

  res.redirect(`https://www.facebook.com/v20.0/dialog/oauth?${params.toString()}`);
}

export async function handleFacebookCallback(req: Request, res: Response): Promise<void> {
  const errorRedirect = (msg: string) =>
    res.redirect(`${env.appUrl}/auth?error=${encodeURIComponent(msg)}`);

  if (!isFacebookOAuthConfigured) {
    errorRedirect('Facebook sign-in is not configured.');
    return;
  }

  const code = String(req.query.code || '');
  const state = String(req.query.state || '');

  if (!code || !verifyOAuthState(req, res, state)) {
    errorRedirect('Facebook sign-in could not be verified. Please try again.');
    return;
  }

  try {
    const redirectUri = `${env.apiPublicUrl}/api/auth/facebook/callback`;
    const tokenParams = new URLSearchParams({
      client_id: env.facebook.appId,
      client_secret: env.facebook.appSecret,
      redirect_uri: redirectUri,
      code,
    });

    const tokenRes = await fetch(
      `https://graph.facebook.com/v20.0/oauth/access_token?${tokenParams.toString()}`
    );

    if (!tokenRes.ok) {
      errorRedirect('Facebook sign-in failed while exchanging authorization code.');
      return;
    }

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      errorRedirect('Facebook sign-in did not return an access token.');
      return;
    }

    const profileParams = new URLSearchParams({
      fields: 'id,name,email,picture.type(large)',
      access_token: tokenJson.access_token,
    });

    const profileRes = await fetch(
      `https://graph.facebook.com/v20.0/me?${profileParams.toString()}`
    );

    if (!profileRes.ok) {
      errorRedirect('Could not fetch your Facebook profile.');
      return;
    }

    const profile = (await profileRes.json()) as {
      id?: string;
      name?: string;
      email?: string;
      picture?: { data?: { url?: string } };
    };

    if (!profile.id || !profile.email) {
      errorRedirect('Facebook account did not share an email address.');
      return;
    }

    const user = await upsertOAuthUser({
      provider: 'FACEBOOK',
      providerId: profile.id,
      email: profile.email,
      name: profile.name || profile.email.split('@')[0],
      avatarUrl: profile.picture?.data?.url || null,
      emailVerified: true,
    });

    const session = await createSession(user.id, getRequestMeta(req));
    setSessionCookie(res, session.token, session.expiresAt);
    res.redirect(`${env.appUrl}/`);
  } catch (err) {
    console.error('[Facebook OAuth Error]', err);
    errorRedirect('Something went wrong during Facebook sign-in.');
  }
}

export function startGitHubOAuth(_req: Request, res: Response, next: NextFunction): void {
  if (!isGitHubOAuthConfigured) {
    next(
      new HttpError(
        503,
        'GitHub sign-in is not configured on this server yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET.'
      )
    );
    return;
  }

  const state = crypto.randomBytes(24).toString('hex');
  setOAuthStateCookie(res, state);

  const redirectUri = `${env.apiPublicUrl}/api/auth/github/callback`;
  const params = new URLSearchParams({
    client_id: env.github.clientId,
    redirect_uri: redirectUri,
    scope: 'read:user user:email',
    state,
  });

  res.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
}

export async function handleGitHubCallback(req: Request, res: Response): Promise<void> {
  const errorRedirect = (msg: string) =>
    res.redirect(`${env.appUrl}/auth?error=${encodeURIComponent(msg)}`);

  if (!isGitHubOAuthConfigured) {
    errorRedirect('GitHub sign-in is not configured.');
    return;
  }

  const code = String(req.query.code || '');
  const state = String(req.query.state || '');

  if (!code || !verifyOAuthState(req, res, state)) {
    errorRedirect('GitHub sign-in could not be verified. Please try again.');
    return;
  }

  try {
    const redirectUri = `${env.apiPublicUrl}/api/auth/github/callback`;
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: env.github.clientId,
        client_secret: env.github.clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
    });

    if (!tokenRes.ok) {
      errorRedirect('GitHub sign-in failed while exchanging authorization code.');
      return;
    }

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      errorRedirect('GitHub sign-in did not return an access token.');
      return;
    }

    const ghHeaders = {
      Authorization: `Bearer ${tokenJson.access_token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'IPL-Arena',
    };

    const profileRes = await fetch('https://api.github.com/user', { headers: ghHeaders });
    if (!profileRes.ok) {
      errorRedirect('Could not fetch your GitHub profile.');
      return;
    }

    const profile = (await profileRes.json()) as {
      id?: number;
      login?: string;
      name?: string | null;
      email?: string | null;
      avatar_url?: string | null;
    };

    let email = profile.email || '';
    let emailVerified = false;

    if (!email) {
      const emailsRes = await fetch('https://api.github.com/user/emails', { headers: ghHeaders });
      if (emailsRes.ok) {
        const emails = (await emailsRes.json()) as Array<{
          email: string;
          primary: boolean;
          verified: boolean;
        }>;
        const primaryVerified = emails.find((e) => e.primary && e.verified);
        const anyVerified = emails.find((e) => e.verified);
        const chosen = primaryVerified || anyVerified || emails[0];
        if (chosen) {
          email = chosen.email;
          emailVerified = chosen.verified;
        }
      }
    } else {
      emailVerified = true;
    }

    if (!profile.id || !email) {
      errorRedirect('GitHub account did not provide an email address.');
      return;
    }

    const user = await upsertOAuthUser({
      provider: 'GITHUB',
      providerId: String(profile.id),
      email,
      name: profile.name || profile.login || email.split('@')[0],
      avatarUrl: profile.avatar_url || null,
      emailVerified,
    });

    const session = await createSession(user.id, getRequestMeta(req));
    setSessionCookie(res, session.token, session.expiresAt);
    res.redirect(`${env.appUrl}/`);
  } catch (err) {
    console.error('[GitHub OAuth Error]', err);
    errorRedirect('Something went wrong during GitHub sign-in.');
  }
}
