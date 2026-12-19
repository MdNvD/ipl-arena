import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  size?: 'default' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, size = 'default' }) => {
  const isLg = size === 'lg';
  return (
  <div className="group flex items-center gap-3 select-none">
    {/* Refined Circular Icon — 10-team unity ring + minimal stumps, bat & seam ball */}
    <div
      className={`relative shrink-0 transition-transform duration-300 group-hover:scale-105 ${
        isLg ? 'h-12 w-12' : 'h-10 w-10'
      }`}
    >
      <svg
        viewBox="0 0 128 128"
        className="h-full w-full drop-shadow-[0_0_16px_rgba(139,92,246,0.38)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brandUnityRing" x1="10" y1="10" x2="118" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="12%" stopColor="#F97316" />
            <stop offset="26%" stopColor="#EF4444" />
            <stop offset="38%" stopColor="#E11D48" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="62%" stopColor="#8B5CF6" />
            <stop offset="74%" stopColor="#0078D7" />
            <stop offset="86%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>

          <radialGradient id="brandNavyCore" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#162038" />
            <stop offset="100%" stopColor="#080B14" />
          </radialGradient>

          <linearGradient id="brandBatBlade" x1="36" y1="90" x2="88" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          <linearGradient id="brandBallGrad" x1="34" y1="28" x2="58" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="52%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>

          <linearGradient id="brandArcTrail" x1="32" y1="88" x2="94" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#00D4FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <circle cx="64" cy="64" r="60" fill="url(#brandNavyCore)" />
        <circle cx="64" cy="64" r="56.5" stroke="url(#brandUnityRing)" strokeWidth="6.5" />
        <circle cx="64" cy="64" r="49" stroke="rgba(255,255,255,0.08)" strokeWidth="1.2" />

        <path
          d="M36 86 C54 98, 86 91, 95 66"
          stroke="url(#brandArcTrail)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <g strokeLinecap="round">
          <rect x="48" y="47" width="6" height="40" rx="3" fill="#E2E8F0" opacity="0.28" />
          <rect x="61" y="45" width="6" height="42" rx="3" fill="#E2E8F0" opacity="0.34" />
          <rect x="74" y="47" width="6" height="40" rx="3" fill="#E2E8F0" opacity="0.28" />
          <rect x="47" y="41" width="16" height="3.8" rx="1.9" fill="#FACC15" />
          <rect x="65" y="41" width="16" height="3.8" rx="1.9" fill="#F97316" />
        </g>

        <g transform="rotate(42 64 64)">
          <rect x="60.5" y="21" width="7" height="24" rx="3.5" fill="#00D4FF" />
          <rect x="60.5" y="21" width="7" height="8" rx="3.2" fill="#14B8A6" />
          <path
            d="M55 47 C55 43.5 58 42 64 42 C70 42 73 43.5 73 47 L73 91 C73 94.5 70 97 64 97 C58 97 55 94.5 55 91 Z"
            fill="url(#brandBatBlade)"
          />
          <line x1="64" y1="45" x2="64" y2="91" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2" strokeLinecap="round" />
        </g>

        <circle cx="43" cy="40" r="12.5" fill="url(#brandBallGrad)" />
        <circle cx="43" cy="40" r="12.5" stroke="#080B14" strokeWidth="2.5" />
        <path
          d="M34.5 34.5 C39 39.5, 42.5 44, 49.5 48"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2.8 2.6"
        />
      </svg>
    </div>

    {/* Existing IPL ARENA typography & CRICKET EXPERIENCE tagline preserved untouched */}
    {!compact && (
      <div className="leading-none">
        <span
          className={`block font-display font-extrabold tracking-tight text-white ${
            isLg ? 'text-[22px]' : 'text-lg'
          }`}
        >
          IPL{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #FACC15 0%, #F97316 11%, #EF4444 22%, #E11D48 33%, #EC4899 44%, #8B5CF6 56%, #0078D7 67%, #3B82F6 78%, #38BDF8 89%, #00D4FF 100%)',
            }}
          >
            ARENA
          </span>
        </span>
        <span
          className={`block font-grotesk font-semibold uppercase tracking-[0.26em] text-[#9CA3AF] ${
            isLg ? 'mt-0.5 text-[10px]' : 'text-[9px]'
          }`}
        >
          Cricket Experience
        </span>
      </div>
    )}
  </div>
  );
};
