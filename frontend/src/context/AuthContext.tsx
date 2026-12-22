import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  provider: 'LOCAL' | 'GOOGLE' | 'FACEBOOK' | 'GITHUB';
  emailVerified: boolean;
  createdAt: string;
}

export interface AuthProviders {
  google: boolean;
  facebook: boolean;
  github: boolean;
  emailResetConfigured: boolean;
}

interface AuthResult {
  ok: boolean;
  message?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  providers: AuthProviders;
  login: (input: { email: string; password: string }) => Promise<AuthResult>;
  register: (input: { name: string; email: string; password: string }) => Promise<AuthResult>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<AuthResult>;
  resetPassword: (input: { token: string; password: string }) => Promise<AuthResult>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const data = (await res.json()) as {
      message?: string;
      details?: Array<{ message: string }>;
    };
    if (Array.isArray(data.details) && data.details[0]?.message) {
      return data.details[0].message;
    }
    if (data.message) return data.message;
  } catch {
    // Ignore non-JSON error bodies
  }
  return fallback;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState<AuthProviders>({
    google: false,
    facebook: false,
    github: false,
    emailResetConfigured: false,
  });

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (!res.ok) {
        setUser(null);
        return;
      }
      const data = (await res.json()) as { user: AuthUser | null };
      setUser(data.user ?? null);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const bootstrap = async () => {
      try {
        const [meRes, provRes] = await Promise.allSettled([
          fetch('/api/auth/me', { credentials: 'include' }),
          fetch('/api/auth/providers', { credentials: 'include' }),
        ]);

        if (active && meRes.status === 'fulfilled' && meRes.value.ok) {
          const data = (await meRes.value.json()) as { user: AuthUser | null };
          setUser(data.user ?? null);
        }
        if (active && provRes.status === 'fulfilled' && provRes.value.ok) {
          const p = (await provRes.value.json()) as AuthProviders;
          setProviders(p);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (input: { email: string; password: string }): Promise<AuthResult> => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(input),
        });
        if (!res.ok) {
          return { ok: false, message: await parseErrorMessage(res, 'Could not sign in.') };
        }
        const data = (await res.json()) as { user: AuthUser };
        setUser(data.user);
        return { ok: true };
      } catch {
        return {
          ok: false,
          message: 'Unable to reach the server. Please check your connection and try again.',
        };
      }
    },
    []
  );

  const register = useCallback(
    async (input: { name: string; email: string; password: string }): Promise<AuthResult> => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(input),
        });
        if (!res.ok) {
          return {
            ok: false,
            message: await parseErrorMessage(res, 'Could not create your account.'),
          };
        }
        const data = (await res.json()) as { user: AuthUser };
        setUser(data.user);
        return { ok: true };
      } catch {
        return {
          ok: false,
          message: 'Unable to reach the server. Please check your connection and try again.',
        };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } finally {
      setUser(null);
    }
  }, []);

  const forgotPassword = useCallback(async (email: string): Promise<AuthResult> => {
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        return {
          ok: false,
          message: await parseErrorMessage(res, 'Could not process your request.'),
        };
      }
      const data = (await res.json()) as { message?: string };
      return {
        ok: true,
        message:
          data.message || 'If an account exists for that email, a reset link has been sent.',
      };
    } catch {
      return { ok: false, message: 'Unable to reach the server. Please try again.' };
    }
  }, []);

  const resetPassword = useCallback(
    async (input: { token: string; password: string }): Promise<AuthResult> => {
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(input),
        });
        if (!res.ok) {
          return {
            ok: false,
            message: await parseErrorMessage(res, 'Could not reset password.'),
          };
        }
        const data = (await res.json()) as { message?: string };
        setUser(null);
        return {
          ok: true,
          message: data.message || 'Password updated. You can now sign in.',
        };
      } catch {
        return { ok: false, message: 'Unable to reach the server. Please try again.' };
      }
    },
    []
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        providers,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
