import React, { useState } from 'react';
import { getPlayerPhoto } from '@/data/playerPhotos';
import { getTeamByCode } from '@/data/teams';

interface PlayerAvatarProps {
  name: string;
  teamCode?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  xs: 'h-7 w-7 rounded-lg text-[10px]',
  sm: 'h-12 w-12 rounded-xl text-xs',
  md: 'h-16 w-16 rounded-2xl text-sm',
  lg: 'h-20 w-16 rounded-2xl text-sm',
} as const;

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

/**
 * Displays a player's verified official IPL headshot cutout PNG with a team-coloured
 * studio backdrop, gracefully falling back to crisp initials if no photo is available.
 */
export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  name,
  teamCode = 'MI',
  size = 'sm',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const photoUrl = getPlayerPhoto(name);
  const team = getTeamByCode(teamCode);
  const primary = team?.primaryColor ?? '#8B5CF6';
  const secondary = team?.secondaryColor ?? '#0F172A';

  return (
    <div
      className={`keep-dark relative shrink-0 overflow-hidden shadow-inner ${SIZE_MAP[size]} ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${primary}38 0%, ${secondary}F0 100%)`,
        border: `1px solid ${primary}55`,
      }}
    >
      {photoUrl && !failed ? (
        <>
          {!loaded && <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />}
          <img
            src={photoUrl}
            alt={name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center font-display font-extrabold text-white">
          {getInitials(name)}
        </div>
      )}
    </div>
  );
};
