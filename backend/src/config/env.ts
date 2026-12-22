import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv,
  isProduction,
  databaseUrl: process.env.DATABASE_URL || '',
  appUrl: (process.env.APP_URL || 'http://localhost:5173').replace(/\/+$/, ''),
  apiPublicUrl: (process.env.API_PUBLIC_URL || 'http://localhost:4000').replace(/\/+$/, ''),
  corsOrigins: (
    process.env.CORS_ORIGIN || 'http://127.0.0.1:5173,http://localhost:5173'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  matchDetailCacheTtlMs:
    Number(process.env.MATCH_DETAIL_CACHE_TTL_SECONDS || 1800) * 1000,
  sessionCookieName: process.env.SESSION_COOKIE_NAME || 'ipl_arena_session',
  sessionTtlDays: Number(process.env.SESSION_TTL_DAYS || 30),
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
  },
  facebook: {
    appId: process.env.FACEBOOK_APP_ID || '',
    appSecret: process.env.FACEBOOK_APP_SECRET || '',
  },
  github: {
    clientId: process.env.GITHUB_CLIENT_ID || '',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'IPL Arena <no-reply@iplarena.app>',
  },
  brevo: {
    apiKey: process.env.BREVO_API_KEY || '',
    senderEmail: process.env.BREVO_SENDER_EMAIL || '',
    senderName: process.env.BREVO_SENDER_NAME || 'IPL Arena',
  },
};

export const isGoogleOAuthConfigured = Boolean(
  env.google.clientId && env.google.clientSecret
);

export const isFacebookOAuthConfigured = Boolean(
  env.facebook.appId && env.facebook.appSecret
);

export const isGitHubOAuthConfigured = Boolean(
  env.github.clientId && env.github.clientSecret
);

export const isSmtpConfigured = Boolean(
  env.smtp.host && env.smtp.user && env.smtp.pass
);

export const isBrevoConfigured = Boolean(
  env.brevo.apiKey && env.brevo.senderEmail
);

export const isEmailResetConfigured = isBrevoConfigured || isSmtpConfigured;
