import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User as UserIcon,
} from 'lucide-react';
import { MEDIA_ASSETS } from '@/assets/media';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button, LinkButton } from '@/components/common/Button';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { EASE_PREMIUM } from '@/animations/motion';

type AuthMode = 'login' | 'register' | 'forgot';

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const GitHubMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AuthPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loading: authLoading, providers, login, register, forgotPassword } = useAuth();
  const { isLight } = useTheme();

  const initialModeParam = searchParams.get('mode');
  const initialMode: AuthMode =
    initialModeParam === 'register' || initialModeParam === 'forgot' ? initialModeParam : 'login';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(searchParams.get('error'));
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/', { replace: true });
    }
  }, [authLoading, user, navigate]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setSuccess(null);
    setPassword('');
    setConfirmPassword('');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('mode', next);
    nextParams.delete('error');
    setSearchParams(nextParams, { replace: true });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const trimmedEmail = email.trim();
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setSubmitting(true);
      const result = await forgotPassword(trimmedEmail);
      setSubmitting(false);
      if (!result.ok) {
        setError(result.message || 'Could not send reset email.');
        return;
      }
      setSuccess(
        result.message || 'If an account exists for that email, a reset link has been sent.'
      );
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setError('Enter your name (at least 2 characters).');
        return;
      }
      if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
        setError('Use at least 8 characters with a letter and a number.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      setSubmitting(true);
      const result = await register({
        name: name.trim(),
        email: trimmedEmail,
        password,
      });
      setSubmitting(false);
      if (!result.ok) {
        setError(result.message || 'Could not create your account.');
        return;
      }
      setSuccess('Account created. Taking you home...');
      window.setTimeout(() => navigate('/', { replace: true }), 450);
      return;
    }

    if (!password) {
      setError('Enter your password.');
      return;
    }

    setSubmitting(true);
    const result = await login({ email: trimmedEmail, password });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.message || 'Invalid email or password.');
      return;
    }
    navigate('/', { replace: true });
  };

  const handleSocialLogin = (provider: 'google' | 'github') => {
    setError(null);
    setSuccess(null);
    const configured = provider === 'google' ? providers.google : providers.github;
    if (!configured) {
      const label = provider === 'google' ? 'Google' : 'GitHub';
      setError(
        `${label} sign-in isn't enabled on this server yet. You can continue with email and password below.`
      );
      return;
    }
    window.location.href = `/api/auth/${provider}`;
  };

  const inputClass =
    'w-full rounded-xl border border-[#394354]/60 bg-[#080B14] py-3 pl-10 pr-4 text-sm text-white placeholder-[#9CA3AF] outline-none transition duration-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

  return (
    <div className="grid min-h-[100svh] bg-[#080B14] lg:grid-cols-12">
      {/* LEFT SPLIT: Stadium visual & brand mark (desktop) */}
      <aside className="keep-dark relative hidden overflow-hidden lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <img
          src={MEDIA_ASSETS.heroStadium}
          alt="Floodlit cricket stadium at night"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, rgba(8,11,20,0.88) 0%, rgba(8,11,20,0.45) 48%, rgba(8,11,20,0.94) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-12 h-80 w-80 rounded-full bg-[#F97316]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-8 h-72 w-72 rounded-full bg-[#00D4FF]/12 blur-[120px]"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" aria-label="Back to IPL Arena home" className="inline-block">
            <BrandLogo size="lg" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          className="relative z-10 max-w-md space-y-4"
        >
          <p className="inline-block font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#20C4D8]">
            2008 – 2026 Archive
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white xl:text-5xl">
            Every over.
            <br />
            Every season.
          </h1>
          <p className="text-sm leading-relaxed text-[#CBD5E1] xl:text-base">
            Follow match scorecards, franchise squads, and league records across nineteen seasons
            of Indian Premier League cricket.
          </p>
        </motion.div>

        <div className="relative z-10 flex items-center gap-6 border-t border-white/12 pt-6 text-xs text-[#9CA3AF]">
          <span>10 Franchises</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>1,243 Matches</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>214 Players</span>
        </div>
      </aside>

      {/* RIGHT SPLIT: Auth card (full-width on mobile) */}
      <main className="relative flex flex-col justify-between px-4 py-6 sm:px-8 lg:col-span-6 lg:justify-center lg:px-14 xl:px-20">
        {/* Top bar (mobile logo + back/theme controls) */}
        <div className="flex items-center justify-between lg:absolute lg:inset-x-8 lg:top-7">
          <div className="lg:hidden">
            <Link to="/" aria-label="IPL Arena Home">
              <BrandLogo />
            </Link>
          </div>

          <div className="hidden lg:block">
            <LinkButton
              to="/"
              variant="secondary"
              size="sm"
              className="px-3.5 py-2 font-semibold normal-case tracking-normal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </LinkButton>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LinkButton
              to="/"
              variant="secondary"
              size="sm"
              aria-label="Back to home"
              className="h-10 w-10 !p-0 lg:hidden"
            >
              <ArrowLeft className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>

        {/* Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          className="mx-auto my-8 w-full max-w-[440px] lg:my-0"
        >
          <div className="arena-card rounded-[28px] p-6 sm:p-8">
            {/* Heading */}
            <div className="mb-6">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
                {mode === 'login'
                  ? 'Sign in'
                  : mode === 'register'
                    ? 'Create account'
                    : 'Reset password'}
              </h2>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">
                {mode === 'login'
                  ? 'Use your email or a connected account to continue.'
                  : mode === 'register'
                    ? 'Set up your IPL Arena account in a few seconds.'
                    : 'Enter your email and we will send a password reset link.'}
              </p>
            </div>

            {/* Login / Register Switcher */}
            {mode !== 'forgot' && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="mb-6 grid grid-cols-2 rounded-2xl border border-white/10 bg-[#080B14] p-1"
              >
                {(
                  [
                    { id: 'login', label: 'Sign in' },
                    { id: 'register', label: 'Register' },
                  ] as const
                ).map((tab) => {
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => switchMode(tab.id)}
                      className={`btn-base relative rounded-xl py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.12em] ${
                        active ? 'text-[#101522]' : 'text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="authModePill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="btn-primary-tab absolute inset-0 rounded-xl"
                        />
                      )}
                      <span
                        className={`relative z-10 ${
                          active ? (isLight ? 'text-[#F1F0E8]' : 'text-[#101522]') : ''
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Status Banners */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key="auth-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/12 px-3.5 py-3 text-xs leading-relaxed text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
              {success && (
                <motion.div
                  key="auth-success"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="status"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-3.5 py-3 text-xs leading-relaxed text-emerald-400"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{success}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social OAuth Buttons */}
            {mode !== 'forgot' && (
              <>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleSocialLogin('google')}
                    className="rounded-xl px-4 py-2.5 font-semibold normal-case tracking-normal"
                  >
                    <GoogleMark />
                    Google
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleSocialLogin('github')}
                    className="rounded-xl px-4 py-2.5 font-semibold normal-case tracking-normal"
                  >
                    <GitHubMark />
                    GitHub
                  </Button>
                </div>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
                    or continue with email
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
              </>
            )}

            {/* Auth Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="mb-1.5 block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
                    >
                      Full name
                    </label>
                    <div className="relative">
                      <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1.5 block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="auth-password"
                        className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
                      >
                        Password
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="rounded text-xs font-medium text-[#D4AF37] transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                      <input
                        id="auth-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          mode === 'register' ? '8+ chars with letter & number' : 'Enter password'
                        }
                        className={`${inputClass} pr-11`}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#9CA3AF] transition hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="auth-confirm-password"
                      className="mb-1.5 block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
                    >
                      Confirm password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                      <input
                        id="auth-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className={`${inputClass} pr-11`}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#9CA3AF] transition hover:text-white"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={submitting}
                  className="mt-1"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {mode === 'login'
                    ? submitting
                      ? 'Signing in...'
                      : 'Sign in'
                    : mode === 'register'
                      ? submitting
                        ? 'Creating account...'
                        : 'Create account'
                      : submitting
                        ? 'Sending link...'
                        : 'Send reset link'}
                </Button>

                {mode === 'forgot' && (
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-medium text-[#9CA3AF] transition hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to sign in
                  </button>
                )}
              </motion.form>
            </AnimatePresence>
          </div>

          <p className="mt-5 text-center text-xs text-[#9CA3AF]">
            By continuing, you agree to the{' '}
            <Link to="/about#terms" className="text-[#CBD5E1] underline underline-offset-4 transition hover:text-[#D4AF37]">
              Terms
            </Link>{' '}
            and{' '}
            <Link to="/about#privacy" className="text-[#CBD5E1] underline underline-offset-4 transition hover:text-[#D4AF37]">
              Privacy Policy
            </Link>
            .
          </p>
        </motion.div>

        <div className="h-4 lg:hidden" />
      </main>
    </div>
  );
};
