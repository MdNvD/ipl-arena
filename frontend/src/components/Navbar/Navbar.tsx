import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Search, User, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { TEAMS } from '@/data/teams';
import { ALL_PLAYERS } from '@/data/players';
import { NEWS_ARTICLES } from '@/data/news';
import { EASE_PREMIUM } from '@/animations/motion';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Matches', to: '/matches' },
  { label: 'Teams', to: '/teams' },
  { label: 'Players', to: '/players' },
  { label: 'Stats', to: '/stats' },
  { label: 'Videos', to: '/videos' },
  { label: 'News', to: '/news' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchOrigin, setSearchOrigin] = useState<string>('50% -48px');
  const [query, setQuery] = useState('');
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLight } = useTheme();
  const { user, logout } = useAuth();
  const isHome = location.pathname === '/';
  const overDarkHero = isLight && isHome && !scrolled;

  useEffect(() => {
    setAccountOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!accountOpen) return;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccountOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [accountOpen]);

  const updateSearchOrigin = useCallback(() => {
    const btn = searchBtnRef.current;
    if (!btn) {
      setSearchOrigin('92% -48px');
      return;
    }
    const rect = btn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const vw = window.innerWidth;
    const panelWidth = Math.min(vw - 32, 672); // matches max-w-2xl + px-4 wrapper
    const panelLeft = (vw - panelWidth) / 2;
    const panelTop = 96; // matches pt-24 wrapper
    setSearchOrigin(`${btnCenterX - panelLeft}px ${btnCenterY - panelTop}px`);
  }, []);

  const openSearch = useCallback(() => {
    updateSearchOrigin();
    setSearchOpen(true);
  }, [updateSearchOrigin]);

  const closeSearch = useCallback(() => {
    updateSearchOrigin();
    setSearchOpen(false);
  }, [updateSearchOrigin]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSearch();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (searchOpen) {
          closeSearch();
        } else {
          openSearch();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, openSearch, closeSearch]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        teams: TEAMS.slice(0, 4),
        players: ALL_PLAYERS.slice(0, 4),
        articles: NEWS_ARTICLES.slice(0, 2),
      };
    }
    return {
      teams: TEAMS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q)
      ).slice(0, 4),
      players: ALL_PLAYERS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.teamCode.toLowerCase().includes(q) ||
          p.role.toLowerCase().includes(q)
      ).slice(0, 4),
      articles: NEWS_ARTICLES.filter(
        (a) => a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  const isActivePath = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          overDarkHero ? 'keep-dark ' : ''
        }${
          scrolled ? 'glass-nav py-3 shadow-[0_10px_40px_rgba(0,0,0,0.45)]' : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* LEFT: Original IPL Arena Circular Logo (matches Sketch 1) */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="IPL Arena Home"
            className="shrink-0"
          >
            <BrandLogo />
          </Link>

          {/* CENTER: Pill-shaped Navigation Bar (matches Sketch 1) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full glass-pill px-2 py-1.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`btn-nav relative rounded-full border border-transparent px-4 py-1.5 font-grotesk text-[13px] font-semibold ${
                    active ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-full border border-white/14 bg-white/10"
                    >
                      <span className="absolute bottom-[3px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#20C4D8]" />
                    </motion.span>
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT: Theme Toggle, Search & Profile icons */}
          <div className="flex items-center gap-2">
            <ThemeToggle overDark={overDarkHero} />
            <button
              ref={searchBtnRef}
              type="button"
              onClick={openSearch}
              aria-label="Open global search"
              className="btn-nav flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#E5E7EB] hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
            {user ? (
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  className="btn-nav flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#394354] bg-white/10 text-xs font-extrabold text-white"
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span>{user.name.trim().charAt(0).toUpperCase() || 'U'}</span>
                  )}
                </button>

                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                      className="absolute right-0 top-full z-50 mt-2.5 w-60 overflow-hidden rounded-2xl border border-white/12 bg-[#0D1322]/98 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
                    >
                      <div className="border-b border-white/10 px-3 py-2.5">
                        <p className="truncate font-display text-sm font-bold text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-[#9CA3AF]">{user.email}</p>
                      </div>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={async () => {
                          setAccountOpen(false);
                          await logout();
                          navigate('/');
                        }}
                        className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left font-grotesk text-xs font-semibold text-[#F87171] transition hover:bg-red-500/12"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/auth"
                aria-label="Sign in or register"
                className="btn-nav flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#E5E7EB] hover:text-white"
              >
                <User className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            onClick={closeSearch}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.06, borderRadius: '999px' }}
              animate={{ opacity: 1, scale: 1, borderRadius: '24px' }}
              exit={{ opacity: 0, scale: 0.06, borderRadius: '999px' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: searchOrigin }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/12 bg-[#111827] shadow-[0_32px_100px_rgba(0,0,0,0.8)] will-change-transform"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Search className="h-5 w-5 text-[#00D4FF]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search teams, players, news articles..."
                  className="w-full bg-transparent text-sm text-white placeholder-[#9CA3AF] outline-none sm:text-base"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="rounded-full p-1.5 text-[#9CA3AF] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] space-y-5 overflow-y-auto p-5">
                {searchResults.teams.length > 0 && (
                  <div>
                    <p className="mb-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                      Teams
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {searchResults.teams.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigate(`/teams/${t.slug}`);
                          }}
                          className="flex items-center justify-between rounded-xl border border-white/8 bg-[#171F30] px-3.5 py-2.5 text-left transition hover:border-[#8B5CF6]/50"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">{t.name}</p>
                            <p className="text-xs text-[#9CA3AF]">{t.city}</p>
                          </div>
                          <span className="font-display text-xs font-bold" style={{ color: t.primaryColor }}>
                            {t.code}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.players.length > 0 && (
                  <div>
                    <p className="mb-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                      Players
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {searchResults.players.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigate(`/players/${p.slug}`);
                          }}
                          className="flex items-center justify-between rounded-xl border border-white/8 bg-[#171F30] px-3.5 py-2.5 text-left transition hover:border-[#00D4FF]/50"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">{p.name}</p>
                            <p className="text-xs text-[#9CA3AF]">{p.role}</p>
                          </div>
                          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-[#00D4FF]">
                            {p.teamCode}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.articles.length > 0 && (
                  <div>
                    <p className="mb-2 font-grotesk text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
                      News
                    </p>
                    <div className="space-y-2">
                      {searchResults.articles.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigate(`/news/${a.slug}`);
                          }}
                          className="flex w-full items-center justify-between rounded-xl border border-white/8 bg-[#171F30] px-3.5 py-2.5 text-left transition hover:border-[#FBBF24]/50"
                        >
                          <p className="truncate pr-4 text-sm font-medium text-white">{a.title}</p>
                          <span className="shrink-0 text-xs text-[#FBBF24]">{a.category}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.teams.length === 0 &&
                  searchResults.players.length === 0 &&
                  searchResults.articles.length === 0 && (
                    <p className="py-6 text-center text-sm text-[#9CA3AF]">
                      No results matched &ldquo;{query}&rdquo;.
                    </p>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
