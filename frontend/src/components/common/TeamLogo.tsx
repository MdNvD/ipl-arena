import React from 'react';
import { getTeamByCode } from '@/data/teams';

import cskLogo from '@/assets/teams/csk.png';
import miLogo from '@/assets/teams/mi.png';
import rcbLogo from '@/assets/teams/rcb.png';
import kkrLogo from '@/assets/teams/kkr.png';
import srhLogo from '@/assets/teams/srh.png';
import rrLogo from '@/assets/teams/rr.png';
import dcLogo from '@/assets/teams/dc.png';
import pbksLogo from '@/assets/teams/pbks.png';
import gtLogo from '@/assets/teams/gt.png';
import lsgLogo from '@/assets/teams/lsg.png';

const TEAM_LOGOS: Record<string, string> = {
  CSK: cskLogo,
  MI: miLogo,
  RCB: rcbLogo,
  KKR: kkrLogo,
  SRH: srhLogo,
  RR: rrLogo,
  DC: dcLogo,
  PBKS: pbksLogo,
  GT: gtLogo,
  LSG: lsgLogo,
};

const LEGACY_ALIAS: Record<string, string> = {
  KXIP: 'PBKS',
  DD: 'DC',
};

interface TeamLogoProps {
  code: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  xs: 'h-7 w-7 p-1 rounded-lg',
  sm: 'h-10 w-10 p-1.5 rounded-xl',
  md: 'h-13 w-13 p-2 rounded-2xl',
  lg: 'h-18 w-18 p-2.5 rounded-2xl',
  xl: 'h-28 w-28 p-3 rounded-3xl',
} as const;

// Logos with predominantly dark navy text benefit from a brighter frosted backing
const NEEDS_LIGHT_BACKING = new Set(['RR', 'CSK', 'MI']);

/**
 * Renders the authentic team logo PNG for each of the 10 active IPL franchises.
 */
export const TeamLogo: React.FC<TeamLogoProps> = ({ code, size = 'md', className = '' }) => {
  const upperCode = code.toUpperCase();
  const mappedCode = LEGACY_ALIAS[upperCode] ?? upperCode;
  const team = getTeamByCode(mappedCode);
  const logoSrc = TEAM_LOGOS[mappedCode];
  const primary = team?.primaryColor ?? '#8B5CF6';
  const secondary = team?.secondaryColor ?? '#111827';
  const lightBacking = NEEDS_LIGHT_BACKING.has(upperCode);

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden shadow-lg transition-transform duration-300 ${SIZE_MAP[size]} ${className}`}
      style={{
        background: lightBacking
          ? 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.96) 0%, rgba(235,240,248,0.88) 100%)'
          : `radial-gradient(circle at 50% 40%, ${primary}26 0%, ${secondary}E8 100%)`,
        border: `1.5px solid ${primary}66`,
        boxShadow: `0 8px 24px -10px ${primary}70`,
      }}
      aria-label={`${team?.name ?? upperCode} logo`}
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={`${team?.name ?? upperCode} logo`}
          className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          draggable={false}
        />
      ) : (
        <span className="font-display text-xs font-extrabold text-white">{upperCode}</span>
      )}
    </div>
  );
};
