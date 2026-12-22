import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'icon' | 'menu';
  overDark?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'icon',
  overDark = false,
  className = '',
}) => {
  const { isLight, toggleTheme } = useTheme();
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  if (variant === 'menu') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={label}
        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 font-grotesk text-xs font-semibold transition-colors ${
          isLight
            ? 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950'
            : 'text-[#CBD5E1] hover:bg-white/8 hover:text-white'
        } ${className}`}
      >
        <span className="flex items-center gap-3">
          <span className="relative flex h-4 w-4 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {isLight ? (
                <motion.span
                  key="moon-menu"
                  initial={{ rotate: -60, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 60, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4 text-[#7C3AED]" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun-menu"
                  initial={{ rotate: 60, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -60, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4 text-[#FBBF24]" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          {isLight ? 'Dark Mode' : 'Light Mode'}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${
            isLight ? 'bg-slate-900/8 text-slate-600' : 'bg-white/10 text-[#9CA3AF]'
          }`}
        >
          {isLight ? 'Off' : 'On'}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 ${
        overDark || !isLight
          ? 'border-white/12 bg-white/5 text-[#E5E7EB] hover:border-[#FBBF24]/60 hover:bg-[#FBBF24]/12 hover:text-white'
          : 'border-slate-900/12 bg-slate-900/[0.04] text-slate-800 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/10 hover:text-[#6D28D9]'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Moon className={`h-4 w-4 ${overDark ? 'text-[#C4B5FD]' : 'text-[#6D28D9]'}`} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Sun className="h-4 w-4 text-[#FBBF24]" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
