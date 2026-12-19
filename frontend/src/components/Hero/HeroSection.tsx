import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Trophy } from 'lucide-react';
import { MEDIA_ASSETS } from '@/assets/media';
import dhoniCutout from '@/assets/legends/dhoni.png';
import kohliCutout from '@/assets/legends/kohli.png';
import rohitCutout from '@/assets/legends/rohit.png';
import { TeamLogo } from '@/components/common/TeamLogo';
import { EASE_PREMIUM } from '@/animations/motion';

const HEADLINE_LINES = [
  ['THE', 'GAME.'],
  ['THE', 'GLORY.'],
  ['THE', 'PASSION.'],
];

type LegendId = 'dhoni' | 'kohli' | 'rohit';
type Slot = 'left' | 'center' | 'right';

interface HeroLegend {
  id: LegendId;
  name: string;
  shortLabel: string;
  teamCode: string;
  roleLabel: string;
  slug: string;
  accent: string;
  photo: string;
  stats: Array<{ label: string; value: string; color: string }>;
}

const HERO_LEGENDS: HeroLegend[] = [
  {
    id: 'kohli',
    name: 'Virat Kohli',
    shortLabel: 'Kohli',
    teamCode: 'RCB',
    roleLabel: 'RCB · All-Time Top Scorer',
    slug: 'virat-kohli',
    accent: '#EF4444',
    photo: kohliCutout,
    stats: [
      { label: 'Matches', value: '283', color: '#FFFFFF' },
      { label: 'IPL Runs', value: '9,336', color: '#F87171' },
      { label: 'Centuries', value: '9', color: '#FBBF24' },
    ],
  },
  {
    id: 'dhoni',
    name: 'MS Dhoni',
    shortLabel: 'Dhoni',
    teamCode: 'CSK',
    roleLabel: 'CSK · 5× Champion Legend',
    slug: 'ms-dhoni',
    accent: '#FACC15',
    photo: dhoniCutout,
    stats: [
      { label: 'Matches', value: '278', color: '#FFFFFF' },
      { label: 'IPL Runs', value: '5,439', color: '#FACC15' },
      { label: 'Titles', value: '5×', color: '#00D4FF' },
    ],
  },
  {
    id: 'rohit',
    name: 'Rohit Sharma',
    shortLabel: 'Rohit',
    teamCode: 'MI',
    roleLabel: 'MI · Captain · 5× Champion',
    slug: 'rohit-sharma',
    accent: '#0078D7',
    photo: rohitCutout,
    stats: [
      { label: 'Matches', value: '281', color: '#FFFFFF' },
      { label: 'IPL Runs', value: '7,329', color: '#38BDF8' },
      { label: 'Titles', value: '5×', color: '#FBBF24' },
    ],
  },
];

// Deterministic slot assignment so all 3 faces are always visible and the selected one moves dead center
const SLOT_MAP: Record<LegendId, Record<LegendId, Slot>> = {
  dhoni: { kohli: 'left', dhoni: 'center', rohit: 'right' },
  kohli: { rohit: 'left', kohli: 'center', dhoni: 'right' },
  rohit: { dhoni: 'left', rohit: 'center', kohli: 'right' },
};

const SLOT_ANIM = {
  left: { x: '-102%', y: 18, scale: 0.78, opacity: 0.88, zIndex: 10 },
  center: { x: '-50%', y: 0, scale: 1.05, opacity: 1, zIndex: 20 },
  right: { x: '2%', y: 18, scale: 0.78, opacity: 0.88, zIndex: 10 },
} as const;

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<LegendId>('dhoni');
  const [loadedPortraits, setLoadedPortraits] = useState<Record<LegendId, boolean>>({
    dhoni: false,
    kohli: false,
    rohit: false,
  });
  const activeLegend = HERO_LEGENDS.find((l) => l.id === activeId) ?? HERO_LEGENDS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-bg-image',
        { scale: 1.0, transformOrigin: 'center center' },
        { scale: 1.1, duration: 24, ease: 'sine.inOut', repeat: -1, yoyo: true }
      );

      gsap.fromTo(
        '.hero-light-orb',
        { opacity: 0.45, scale: 0.95 },
        {
          opacity: 0.85,
          scale: 1.08,
          duration: 6,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: 1.5,
        }
      );

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.6 })
        .from(
          '.hero-word',
          { yPercent: 115, opacity: 0, duration: 0.7, stagger: 0.08 },
          '-=0.35'
        )
        .from('.hero-description', { y: 16, opacity: 0, duration: 0.55 }, '-=0.38')
        .from('.hero-player-wrap', { x: 48, opacity: 0, duration: 0.75 }, '-=0.85')
        .from('.hero-scroll-cue', { opacity: 0, y: 10, duration: 0.45 }, '-=0.2');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const target = document.getElementById('teams');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="keep-dark relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#080B14] pt-24 pb-16 lg:pt-28"
    >
      {/* Full-width cinematic night cricket stadium background */}
      <img
        src={MEDIA_ASSETS.heroStadium}
        alt="Packed floodlit cricket stadium at night"
        className="hero-bg-image pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-80 blur-[0.6px] contrast-[1.08] saturate-[1.12] will-change-transform"
      />

      {/* Sculpted dark navy & black readability overlay (opens up across stadium bowl) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,11,20,0.92) 0%, rgba(8,11,20,0.72) 40%, rgba(8,11,20,0.34) 70%, rgba(8,11,20,0.58) 100%)',
        }}
      />
      {/* Top & bottom broadcast transition fades */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,11,20,0.78) 0%, rgba(8,11,20,0.1) 28%, rgba(8,11,20,0.18) 72%, rgba(8,11,20,0.96) 100%)',
        }}
      />
      {/* Subtle cinematic edge vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 78% at 54% 48%, transparent 45%, rgba(4,6,14,0.78) 100%)',
        }}
      />
      {/* Soft blue & purple stadium floodlight atmosphere glows */}
      <div className="hero-light-orb pointer-events-none absolute -top-28 left-[14%] h-[460px] w-[460px] rounded-full bg-[#00D4FF]/18 blur-[135px]" />
      <div className="hero-light-orb pointer-events-none absolute left-[42%] top-[10%] h-[360px] w-[520px] rounded-full bg-[#8B5CF6]/16 blur-[140px]" />
      <div className="hero-light-orb pointer-events-none absolute right-[4%] bottom-[8%] h-[420px] w-[420px] rounded-full bg-[#3B82F6]/16 blur-[140px]" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* LEFT COLUMN: Typography & CTAs */}
        <div className="lg:col-span-6">
          <div className="hero-eyebrow mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FBBF24] shadow-[0_0_12px_#FBBF24]" />
            <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.26em] text-[#E5E7EB]">
              Welcome to IPL Arena
            </span>
          </div>

          <h1 className="font-display text-[48px] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-[64px] xl:text-[80px]">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={idx} className="block overflow-hidden">
                {line.map((word) => {
                  const isPassion = word === 'PASSION.';
                  return (
                    <span
                      key={word}
                      className={`hero-word mr-3.5 inline-block ${
                        isPassion ? 'bg-clip-text text-transparent' : 'text-white'
                      }`}
                      style={
                        isPassion
                          ? {
                              backgroundImage:
                                'linear-gradient(90deg, #FACC15 0%, #F97316 11%, #EF4444 22%, #E11D48 33%, #EC4899 44%, #8B5CF6 56%, #0078D7 67%, #3B82F6 78%, #38BDF8 89%, #00D4FF 100%)',
                            }
                          : undefined
                      }
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="hero-description mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Experience the excitement of the Indian Premier League. Explore teams, legendary
            players, match results, statistics and unforgettable cricket moments.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: EASE_PREMIUM }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/teams"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] px-7 py-3.5 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#080B14] shadow-[0_12px_36px_rgba(0,212,255,0.28)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_16px_46px_rgba(139,92,246,0.42)]"
            >
              Explore Teams
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/matches"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#080B14]/55 px-7 py-3.5 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#00D4FF]/70 hover:bg-white/12"
            >
              View Matches
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48, ease: EASE_PREMIUM }}
            className="mt-10 grid grid-cols-3 items-start gap-3 border-t border-white/12 pt-6 sm:flex sm:flex-wrap sm:gap-x-9 sm:gap-y-4"
          >
            <div>
              <p className="font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                10
              </p>
              <p className="mt-1 font-grotesk text-[9px] font-medium uppercase tracking-[0.14em] text-[#9CA3AF] sm:text-[11px] sm:tracking-[0.18em]">
                Franchises
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-extrabold leading-tight text-[#FBBF24] sm:text-2xl">
                19
              </p>
              <p className="mt-1 font-grotesk text-[9px] font-medium uppercase tracking-[0.14em] text-[#9CA3AF] sm:text-[11px] sm:tracking-[0.18em]">
                Seasons
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 font-display text-xl font-extrabold leading-tight text-white sm:gap-2 sm:text-2xl">
                <Trophy className="h-4 w-4 shrink-0 text-[#F87171] sm:h-5 sm:w-5" />
                RCB
              </p>
              <p className="mt-1 font-grotesk text-[9px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF] sm:text-[11px] sm:tracking-[0.18em]">
                <span className="sm:hidden">Champions · 25&26</span>
                <span className="hidden sm:inline">Reigning Champions · 2025 & 26</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive 3-Player Real Cutout Carousel (All 3 ALWAYS visible!) */}
        <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
          <div className="hero-player-wrap relative w-full max-w-[560px]">
            <div
              className="pointer-events-none absolute -inset-4 rounded-[38px] opacity-60 blur-3xl transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${activeLegend.accent}66 0%, rgba(139,92,246,0.2) 58%, transparent 82%)`,
              }}
            />

            <div className="relative overflow-hidden rounded-[34px] border border-white/12 bg-gradient-to-b from-[#131C30]/92 via-[#0B111E]/95 to-[#080B14] shadow-[0_32px_100px_rgba(0,0,0,0.82)]">
              {/* Top Pill + Legend Switcher */}
              <div className="relative z-40 flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080B14]/75 px-3 py-1 backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeLegend.accent }}
                  />
                  <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    IPL Legends Trio
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#080B14]/80 p-1 backdrop-blur-md">
                  {HERO_LEGENDS.map((leg) => {
                    const isActive = activeId === leg.id;
                    return (
                      <button
                        key={leg.id}
                        type="button"
                        onClick={() => setActiveId(leg.id)}
                        className={`relative rounded-full px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                          isActive ? 'text-[#080B14]' : 'text-[#9CA3AF] hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroLegendTogglePill"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-full"
                            style={{ backgroundColor: leg.accent }}
                          />
                        )}
                        <span className="relative z-10">{leg.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3-Player Stage — ALL 3 REAL FACES ALWAYS MOUNTED & VISIBLE */}
              <div className="relative h-[370px] w-full overflow-hidden sm:h-[420px]">
                {/* Ambient Rim Glows */}
                <div
                  className="pointer-events-none absolute left-1/2 top-[12%] h-60 w-60 -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500"
                  style={{ backgroundColor: `${activeLegend.accent}42` }}
                />

                {HERO_LEGENDS.map((legend) => {
                  const slot = SLOT_MAP[activeId][legend.id];
                  const anim = SLOT_ANIM[slot];
                  const defaultAnim = SLOT_ANIM[SLOT_MAP.dhoni[legend.id]];
                  const isCenter = slot === 'center';
                  const isLoaded = loadedPortraits[legend.id];

                  return (
                    <motion.button
                      key={legend.id}
                      type="button"
                      aria-label={`Focus ${legend.name}`}
                      onClick={() => setActiveId(legend.id)}
                      initial={defaultAnim}
                      animate={{
                        x: anim.x,
                        y: anim.y,
                        scale: anim.scale,
                        opacity: anim.opacity,
                        zIndex: anim.zIndex,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 26,
                      }}
                      className="absolute bottom-8 left-1/2 flex h-[86%] w-[56%] cursor-pointer items-end justify-center border-0 bg-transparent p-0 outline-none focus:outline-none sm:w-[52%]"
                    >
                      {!isLoaded && (
                        <div
                          aria-hidden="true"
                          className="skeleton-shimmer absolute inset-x-[16%] bottom-0 top-[14%] rounded-t-full opacity-70"
                        />
                      )}
                      <img
                        src={legend.photo}
                        alt={legend.name}
                        draggable={false}
                        loading="eager"
                        fetchPriority={legend.id === 'dhoni' ? 'high' : 'auto'}
                        onLoad={() =>
                          setLoadedPortraits((prev) =>
                            prev[legend.id] ? prev : { ...prev, [legend.id]: true }
                          )
                        }
                        className={`h-full w-full select-none object-contain object-bottom transition-[filter,opacity] duration-500 ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          filter: isCenter
                            ? `drop-shadow(0 12px 28px ${legend.accent}80)`
                            : 'brightness(0.82) saturate(0.9)',
                        }}
                      />
                    </motion.button>
                  );
                })}

                {/* Smooth bottom vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#080B14] via-[#080B14]/75 to-transparent" />
              </div>

              {/* Active Legend Glass Stats Overlay */}
              <div className="relative z-40 mx-4 mb-4 -mt-12 rounded-2xl border border-white/12 bg-[#111827]/90 p-4 backdrop-blur-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLegend.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <TeamLogo code={activeLegend.teamCode} size="sm" />
                        <div>
                          <p className="font-display text-xl font-extrabold leading-tight text-white">
                            {activeLegend.name}
                          </p>
                          <p
                            className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em]"
                            style={{ color: activeLegend.accent }}
                          >
                            {activeLegend.roleLabel}
                          </p>
                        </div>
                      </div>
                      <Link
                        to={`/players/${activeLegend.slug}`}
                        className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white transition hover:border-white/40 hover:bg-white/12"
                      >
                        Profile
                      </Link>
                    </div>

                    <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                      {activeLegend.stats.map((s) => (
                        <div key={s.label}>
                          <p className="font-grotesk text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                            {s.label}
                          </p>
                          <p className="font-display text-lg font-extrabold" style={{ color: s.color }}>
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={handleScrollDown}
        className="hero-scroll-cue absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#9CA3AF] transition hover:text-white md:flex"
        aria-label="Scroll to Teams section"
      >
        <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.26em]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#00D4FF]" />
      </button>
    </section>
  );
};
