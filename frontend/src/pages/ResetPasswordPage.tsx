import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/common/Button';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import { EASE_PREMIUM } from '@/animations/motion';

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    token ? null : 'This reset link is missing a token. Request a new password reset email.'
  );
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!token) {
      setError('Reset token is missing.');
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
    const result = await resetPassword({ token, password });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message || 'Could not reset password.');
      return;
    }

    setSuccess(result.message || 'Password updated. Redirecting to sign in...');
    window.setTimeout(() => navigate('/auth?mode=login', { replace: true }), 1400);
  };

  const inputClass =
    'w-full rounded-xl border border-[#394354]/60 bg-[#080B14] py-3 pl-10 pr-11 text-sm text-white placeholder-[#9CA3AF] outline-none transition duration-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';

  return (
    <div className="flex min-h-[100svh] flex-col justify-between bg-[#080B14] px-4 py-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
        <Link to="/" aria-label="IPL Arena Home">
          <BrandLogo />
        </Link>
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_PREMIUM }}
        className="mx-auto my-8 w-full max-w-[440px]"
      >
        <div className="arena-card rounded-[28px] p-6 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold text-white">Choose a new password</h1>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            Pick a strong password you haven’t used before on IPL Arena.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/12 px-3.5 py-3 text-xs leading-relaxed text-red-400"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-3.5 py-3 text-xs leading-relaxed text-emerald-400"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reset-password"
                className="mb-1.5 block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
              >
                New password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  id="reset-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8+ chars with letter & number"
                  className={inputClass}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#9CA3AF] transition hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-confirm"
                className="mb-1.5 block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD5E1]"
              >
                Confirm password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  id="reset-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={submitting || !token}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Updating...' : 'Update password'}
            </Button>
          </form>

          <Link
            to="/auth?mode=login"
            className="mt-5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#9CA3AF] transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to sign in
          </Link>
        </div>
      </motion.div>

      <div className="h-6" />
    </div>
  );
};
