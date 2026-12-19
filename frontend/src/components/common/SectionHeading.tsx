import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
  rightSlot?: React.ReactNode;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  rightSlot,
}) => (
  <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      {eyebrow && (
        <div className="mb-2 inline-flex items-center gap-2 font-grotesk text-xs font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.05]">
        {title}
      </h2>
      {subtitle && <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">{subtitle}</p>}
    </div>

    <div className="flex flex-wrap items-center gap-3">
      {rightSlot}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-grotesk text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10"
        >
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  </div>
);
