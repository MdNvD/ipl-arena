import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CalendarDays,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Newspaper,
  PlayCircle,
  Shield,
  Users,
} from 'lucide-react';
import { EASE_PREMIUM } from '@/animations/motion';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuth } from '@/context/AuthContext';

const PRIMARY_ITEMS = [
  { id: 'home', label: 'Home', to: '/', icon: Home },
  { id: 'matches', label: 'Matches', to: '/matches', icon: CalendarDays },
  { id: 'teams', label: 'Teams', to: '/teams', icon: Shield },
  { id: 'players', label: 'Players', to: '/players', icon: Users },
] as const;

const MORE_ITEMS = [
  { label: 'Statistics', to: '/stats', icon: BarChart3 },
  { label: 'Videos', to: '/videos', icon: PlayCircle },
  { label: 'News', to: '/news', icon: Newspaper },
] as const;

export const MobileBottomDock: React.FC = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen]);

  const isPathActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  const isMoreRouteActive = MORE_ITEMS.some((item) => pathname.startsWith(item.to));
  const activeId = moreOpen
    ? 'more'
    : PRIMARY_ITEMS.find((item) => isPathActive(item.to))?.id ??
      (isMoreRouteActive ? 'more' : null);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-40 flex justify-center px-3 lg:hidden"
      style={{ bottom: 'calc(14px + env(safe-area-inset-bottom, 0px))' }}
    >
      <motion.nav
        ref={dockRef}
        aria-label="Mobile quick navigation"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_PREMIUM }}
        className="pointer-events-auto relative w-full max-w-[420px]"
      >
        {/* Animated "More" Popup Menu */}
        <AnimatePresence>
          {moreOpen && (
            <motion.div
              role="menu"
              aria-label="More navigation links"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.22, ease: EASE_PREMIUM }}
              className="absolute bottom-full right-0 mb-3 w-48 overflow-hidden rounded-2xl border border-white/14 bg-[#0B1020]/94 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              {MORE_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isPathActive(item.to);
                return (
                  <Link
                    key={item.to}
                    role="menuitem"
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={`btn-nav flex items-center gap-3 rounded-xl border px-3.5 py-2.5 font-grotesk text-xs font-semibold ${
                      active
                        ? 'border-white/14 bg-white/10 text-white'
                        : 'border-transparent text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-[#20C4D8]' : 'text-[#9CA3AF]'}`}
                    />
                    {item.label}
                  </Link>
                );
              })}
              <div className="my-1 h-px bg-white/10" />
              <ThemeToggle variant="menu" />
              <div className="my-1 h-px bg-white/10" />
              {user ? (
                <button
                  type="button"
                  role="menuitem"
                  onClick={async () => {
                    setMoreOpen(false);
                    await logout();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left font-grotesk text-xs font-semibold text-[#F87171] transition hover:bg-red-500/12"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span className="truncate">Sign out ({user.name.split(' ')[0]})</span>
                </button>
              ) : (
                <Link
                  role="menuitem"
                  to="/auth"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-grotesk text-xs font-semibold text-[#CBD5E1] transition hover:bg-white/8 hover:text-white"
                >
                  <LogIn className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                  Sign in / Register
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pill-Shaped Floating Dock */}
        <div className="flex items-center justify-between gap-1 rounded-full border border-white/14 bg-[#080C18]/86 p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.78),0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-2xl">
          {PRIMARY_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={() => setMoreOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`btn-nav relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full border border-transparent px-2 py-2 ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileDockActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/14 bg-white/10"
                  >
                    <span className="absolute bottom-[3px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#20C4D8]" />
                  </motion.span>
                )}
                <motion.span
                  animate={{ scale: isActive ? 1.08 : 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  className={`relative z-10 flex items-center justify-center ${
                    isActive ? 'text-[#20C4D8]' : ''
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                </motion.span>
                <span className="relative z-10 font-grotesk text-[10px] font-bold leading-none tracking-[0.04em]">
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* More Menu Trigger */}
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-haspopup="menu"
            aria-label="More pages"
            className={`btn-nav relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full border border-transparent px-2 py-2 ${
              activeId === 'more' ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            {activeId === 'more' && (
              <motion.span
                layoutId="mobileDockActivePill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full border border-white/14 bg-white/10"
              >
                <span className="absolute bottom-[3px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#20C4D8]" />
              </motion.span>
            )}
            <motion.span
              animate={{ scale: activeId === 'more' ? 1.08 : 1, rotate: moreOpen ? 45 : 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className={`relative z-10 flex items-center justify-center ${
                activeId === 'more' ? 'text-[#20C4D8]' : ''
              }`}
            >
              <LayoutGrid className="h-[18px] w-[18px]" strokeWidth={activeId === 'more' ? 2.4 : 2} />
            </motion.span>
            <span className="relative z-10 font-grotesk text-[10px] font-bold leading-none tracking-[0.04em]">
              More
            </span>
          </button>
        </div>
      </motion.nav>
    </div>
  );
};
