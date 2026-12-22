import { Router } from 'express';
import {
  forgotPassword,
  getAuthProviders,
  getCurrentUser,
  handleFacebookCallback,
  handleGitHubCallback,
  handleGoogleCallback,
  login,
  logout,
  register,
  resetPassword,
  startFacebookOAuth,
  startGitHubOAuth,
  startGoogleOAuth,
} from '../controllers/authController';
import { createRateLimiter } from '../middleware/rateLimit';

export const authRouter = Router();

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 25,
  message: 'Too many authentication attempts. Please wait a few minutes and try again.',
});

const resetLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 8,
  message: 'Too many password reset requests. Please try again later.',
});

authRouter.get('/providers', getAuthProviders);
authRouter.get('/me', getCurrentUser);

authRouter.post('/register', authLimiter, register);
authRouter.post('/login', authLimiter, login);
authRouter.post('/logout', logout);

authRouter.post('/forgot-password', resetLimiter, forgotPassword);
authRouter.post('/reset-password', resetLimiter, resetPassword);

authRouter.get('/google', startGoogleOAuth);
authRouter.get('/google/callback', handleGoogleCallback);

authRouter.get('/facebook', startFacebookOAuth);
authRouter.get('/facebook/callback', handleFacebookCallback);

authRouter.get('/github', startGitHubOAuth);
authRouter.get('/github/callback', handleGitHubCallback);
