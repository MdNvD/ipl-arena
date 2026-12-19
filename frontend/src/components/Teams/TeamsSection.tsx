import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Trophy, UserCheck, Building2, X } from 'lucide-react';
import { TEAMS } from '@/data/teams';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TeamLogo } from '@/components/common/TeamLogo';
import { getTeamStadiumImage } from '@/assets/stadiums';
import { EASE_PREMIUM } from '@/animations/motion';
import { useTheme } from '@/context/ThemeContext';

export const TeamsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { isLight } = useTheme();

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 560);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const centerTeamCard = (id: string) => {
    const container = scrollRef.current;
    const card = cardRefs.current[id];
    if (!container || !card) return;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetLeft =
      container.scrollLeft + (cardRect.left - containerRect.left) - (containerRect.width - cardRect.width) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const toggleTeam = (id: string) => {
    setExpandedId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        // Center immediately & re-center once layout expansion settles on both mobile & laptop
        window.setTimeout(() => centerTeamCard(next), 120);
        window.setTimeout(() => centerTeamCard(next), 480);
      }
      return next;
    });
  };

  const activeTeam = TEAMS.find((t) => t.id === expandedId) ?? null;

  return (
    <section
      id="teams"
      className={`relative overflow-hidden border-t border-white/5 py-20 transition-all duration-700 lg:py-24 ${
        activeTeam ? 'keep-dark' : ''
      }`}
      style={{
        background: activeTeam
          ? `radial-gradient(ellipse 90% 80% at 50% 45%, ${activeTeam.primaryColor}48 0%, ${activeTeam.secondaryColor}E6 48%, #080B14 100%)`
          : isLight
            ? '#F4F7FB'
            : '#080B14',
      }}
    >
      {/* Selected Team's Real Home Ground Background */}
      <AnimatePresence mode="wait">
        {activeTeam && (
          <motion.img
            key={activeTeam.code}
            src={getTeamStadiumImage(activeTeam.code)}
            alt={`${activeTeam.homeGround}, ${activeTeam.city}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.28, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center contrast-[1.06]"
          />
        )}
      </AnimatePresence>

      {/* Subtle animated ambient tint overlay matching selected team's primary color */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: activeTeam
            ? `linear-gradient(180deg, rgba(8,11,20,0.65) 0%, ${activeTeam.primaryColor}22 50%, rgba(8,11,20,0.8) 100%)`
            : 'none',
          opacity: activeTeam ? 1 : 0,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="10 Iconic Franchises"
          title="IPL Teams"
          subtitle="Click any franchise card to expand its championship legacy, leadership, and home fortress."
          rightSlot={
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="Scroll teams left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111827] text-white transition hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="Scroll teams right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111827] text-white transition hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        {/* Horizontal Scrolling Strip — matches Sketch 1 ([CSK] [MI] [RCB] ...) */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2"
        >
          {TEAMS.map((team, idx) => {
            const isExpanded = expandedId === team.id;

            return (
              <motion.article
                key={team.id}
                ref={(el) => {
                  cardRefs.current[team.id] = el;
                }}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                onClick={() => {
                  if (!isExpanded) toggleTeam(team.id);
                }}
                transition={{
                  opacity: { duration: 0.5, delay: Math.min(idx * 0.055, 0.4), ease: EASE_PREMIUM },
                  y: { duration: 0.5, delay: Math.min(idx * 0.055, 0.4), ease: EASE_PREMIUM },
                  layout: { duration: 0.45, ease: EASE_PREMIUM },
                }}
                className={`group relative shrink-0 snap-center overflow-hidden rounded-[26px] border transition-colors duration-300 ${
                  isExpanded
                    ? 'w-[92vw] max-w-[660px] cursor-default sm:w-[600px] lg:w-[650px]'
                    : 'w-[215px] cursor-pointer sm:w-[240px] lg:w-[258px]'
                }`}
                style={{
                  background: isExpanded
                    ? team.gradient
                    : isLight && !activeTeam
                      ? `linear-gradient(160deg, ${team.primaryColor}18 0%, #FFFFFF 55%, #F8FAFC 100%)`
                      : `linear-gradient(160deg, ${team.primaryColor}1A 0%, rgba(23, 31, 48, 0.96) 55%, rgba(12, 17, 29, 0.98) 100%)`,
                  borderColor: isExpanded
                    ? `${team.primaryColor}88`
                    : isLight && !activeTeam
                      ? `${team.primaryColor}35`
                      : 'rgba(255,255,255,0.09)',
                  boxShadow: isExpanded
                    ? `0 24px 60px -22px ${team.primaryColor}55`
                    : isLight && !activeTeam
                      ? '0 14px 32px -20px rgba(15,23,42,0.18), 0 1px 2px rgba(15,23,42,0.05)'
                      : '0 10px 30px -18px rgba(0,0,0,0.8)',
                }}
              >
                {/* Ambient team colour glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500"
                  style={{
                    backgroundColor: team.primaryColor,
                    opacity: isExpanded ? 0.35 : 0.14,
                  }}
                />

                {!isExpanded ? (
                  /* COMPACT CARD VIEW */
                  <div className="relative flex h-[270px] flex-col items-center justify-between p-6 text-center transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.16em]"
                        style={{
                          backgroundColor:
                            isLight && !activeTeam ? `${team.primaryColor}28` : `${team.primaryColor}22`,
                          color:
                            isLight && !activeTeam && team.code === 'CSK'
                              ? '#A16207'
                              : team.primaryColor,
                        }}
                      >
                        {`${team.totalChampionships} ${team.totalChampionships <= 1 ? 'Title' : 'Titles'}`}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: team.primaryColor }}
                      />
                    </div>

                    <div className="transition-transform duration-300 group-hover:scale-110">
                      <TeamLogo code={team.code} size="xl" />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">
                        {team.code}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs font-medium text-[#CBD5E1]">
                        {team.name}
                      </p>
                      <p className="mt-2 font-grotesk text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors group-hover:text-white">
                        Tap to expand
                      </p>
                    </div>
                  </div>
                ) : (
                  /* EXPANDED CARD VIEW (Single card expanded at a time) */
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${team.id}-expanded`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                      className="relative flex min-h-[270px] flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7"
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedId(null);
                        }}
                        aria-label={`Collapse ${team.name}`}
                        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition hover:bg-black/60"
                      >
                        <X className="h-4 w-4" />
                      </button>

                      {/* Enlarged Emblem */}
                      <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                        className="flex shrink-0 flex-col items-center gap-3 sm:w-36"
                      >
                        <TeamLogo code={team.code} size="xl" className="h-32 w-32 p-3.5" />
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1 text-[11px] font-bold text-[#FBBF24]">
                          <Trophy className="h-3.5 w-3.5" />
                          {team.totalChampionships}{' '}
                          {team.totalChampionships === 1 ? 'Trophy' : 'Trophies'}
                        </div>
                      </motion.div>

                      {/* Team Information */}
                      <div className="flex-1 space-y-3 pr-4">
                        <div>
                          <span
                            className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em]"
                            style={{ color: team.primaryColor }}
                          >
                            {team.code} · {team.city}
                          </span>
                          <h3 className="mt-0.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                            {team.name}
                          </h3>
                        </div>

                        <p className="text-xs leading-relaxed text-[#E5E7EB]/90 sm:text-sm">
                          {team.description}
                        </p>

                        <div className="grid gap-2 text-xs text-[#E5E7EB] sm:grid-cols-2">
                          <div className="flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2">
                            <Building2 className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                            <span className="truncate">{team.owner}</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                            <span className="truncate">{team.homeGround}</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2">
                            <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
                            <span className="truncate">Captain: {team.captain}</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2">
                            <Trophy className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
                            <span className="truncate">
                              {team.championshipYears.length > 0
                                ? team.championshipYears.join(', ')
                                : 'Chasing Maiden Title'}
                            </span>
                          </div>
                        </div>

                        <div className="pt-1">
                          <Link
                            to={`/teams/${team.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14] transition hover:scale-[1.03]"
                          >
                            Explore Team
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
