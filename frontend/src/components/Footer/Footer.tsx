import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Globe, Instagram, Youtube } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { EASE_PREMIUM } from '@/animations/motion';

const TEN_TEAM_GRADIENT =
  'linear-gradient(90deg, #FACC15 0%, #F97316 12%, #EF4444 24%, #E11D48 36%, #EC4899 48%, #8B5CF6 60%, #0078D7 72%, #3B82F6 84%, #38BDF8 92%, #14B8A6 100%)';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Matches', to: '/matches' },
  { label: 'Teams', to: '/teams' },
  { label: 'Players', to: '/players' },
];

const ARENA_LINKS = [
  { label: 'Statistics', to: '/stats' },
  { label: 'Videos', to: '/videos' },
  { label: 'News', to: '/news' },
];

const LEGAL_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/about#privacy' },
  { label: 'Terms & Conditions', to: '/about#terms' },
];

const SOCIAL_LINKS = [
  { icon: Globe, label: 'Official IPL Reference', href: 'https://www.iplt20.com/' },
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/' },
];

const BackToTopButton: React.FC<{ onClick: () => void; className?: string }> = ({
  onClick,
  className = '',
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Back to top"
    className={`group relative shrink-0 rounded-full p-[1px] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95 ${className}`}
    style={{ backgroundImage: TEN_TEAM_GRADIENT }}
  >
    <span className="flex items-center gap-1.5 rounded-full bg-[#090D18] px-3.5 py-2 font-grotesk text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 group-hover:bg-[#111827] sm:gap-2 sm:px-4">
      Back to Top
      <ArrowUp className="h-3.5 w-3.5 text-[#00D4FF] transition-transform duration-300 group-hover:-translate-y-0.5" />
    </span>
  </button>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#060810] pb-[calc(98px+env(safe-area-inset-bottom,0px))] pt-12 lg:pb-8 lg:pt-14">
      {/* Subtle Ambient Top Highlight */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[560px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/7 blur-[110px]" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-10">
          {/* COLUMN 1: Brand Identity & Social */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="lg:col-span-5"
          >
            <Link
              to="/"
              onClick={scrollToTop}
              aria-label="IPL Arena Home"
              className="inline-block"
            >
              <BrandLogo size="lg" />
            </Link>

            <p className="mt-4 max-w-[360px] text-sm leading-[1.7] text-[#A3B0C2]">
              A modern cricket entertainment platform inspired by the Indian Premier League —
              verified championship records, complete match archives, real squad profiles, and
              league analytics.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 p-[1px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_22px_-6px_rgba(0,212,255,0.45)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundImage: TEN_TEAM_GRADIENT }}
                  />
                  <span className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-[#0C111E] text-[#CBD5E1] transition-colors duration-300 group-hover:text-white">
                    <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* NAVIGATION GROUPS: Explore + Legal side-by-side & IPL Arena + Back-to-Top below on mobile; Explore | IPL Arena | Legal on desktop */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:col-span-7 lg:grid-cols-7 lg:gap-8">
            {/* EXPLORE */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_PREMIUM }}
              className="order-1 lg:order-1 lg:col-span-2"
            >
              <h3 className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                Explore
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#9CA3AF] transition-colors duration-200 hover:text-[#00D4FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* IPL ARENA (Single horizontal line + Back to Top aligned & slightly left on mobile) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_PREMIUM }}
              className="order-3 col-span-2 border-t border-white/6 pt-5 lg:order-2 lg:col-span-2 lg:border-t-0 lg:pt-0"
            >
              <h3 className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                IPL Arena
              </h3>
              <div className="mt-3 flex items-center justify-between gap-2 lg:mt-3.5 lg:block">
                <ul className="flex flex-row flex-wrap items-center gap-x-3.5 gap-y-2 sm:gap-x-5 lg:flex-col lg:items-start lg:gap-x-0 lg:gap-y-2.5">
                  {ARENA_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="whitespace-nowrap text-sm text-[#9CA3AF] transition-colors duration-200 hover:text-[#00D4FF]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <BackToTopButton onClick={scrollToTop} className="mr-2 sm:mr-3 lg:hidden" />
              </div>
            </motion.div>

            {/* LEGAL */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_PREMIUM }}
              className="order-2 lg:order-3 lg:col-span-3"
            >
              <h3 className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                Legal
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#9CA3AF] transition-colors duration-200 hover:text-[#00D4FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Thin 10-Team Multicolour Gradient Divider */}
        <div
          aria-hidden="true"
          className="mt-10 h-[1.5px] w-full rounded-full opacity-75 lg:mt-11"
          style={{ backgroundImage: TEN_TEAM_GRADIENT }}
        />

        {/* BOTTOM BAR: Dynamic Copyright + Desktop Back to Top */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_PREMIUM }}
          className="mt-6 flex flex-col items-center justify-between gap-4 lg:flex-row"
        >
          <p className="text-center text-xs leading-relaxed text-[#9CA3AF] lg:text-left">
            &copy; {currentYear} IPL Arena. Personal portfolio project inspired by{' '}
            <a
              href="https://www.iplt20.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[#CBD5E1] underline decoration-white/25 underline-offset-4 transition hover:text-[#00D4FF]"
            >
              iplt20.com
            </a>
            . Not affiliated with BCCI or IPL.
          </p>

          <BackToTopButton onClick={scrollToTop} className="hidden lg:inline-block" />
        </motion.div>
      </div>
    </footer>
  );
};
