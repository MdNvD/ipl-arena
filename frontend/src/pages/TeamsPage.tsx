import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Trophy, UserCheck } from 'lucide-react';
import { TEAMS } from '@/data/teams';
import { TeamLogo } from '@/components/common/TeamLogo';
import { SectionHeading } from '@/components/common/SectionHeading';

export const TeamsPage: React.FC = () => (
  <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <SectionHeading
        eyebrow="All Franchises"
        title="IPL Teams"
        subtitle="Explore all 10 active Indian Premier League franchises with verified championship history through 2026."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TEAMS.map((team) => (
          <Link
            key={team.id}
            to={`/teams/${team.slug}`}
            className="keep-dark group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1.5"
            style={{
              background: team.gradient,
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <TeamLogo code={team.code} size="lg" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-bold text-[#FBBF24]">
                <Trophy className="h-3.5 w-3.5" />
                {team.totalChampionships}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                {team.code} · {team.city}
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white">{team.name}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-white/80">{team.description}</p>
            </div>

            <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <UserCheck className="h-3.5 w-3.5 text-[#00D4FF]" />
                <span>Captain: {team.captain}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>{team.homeGround}</span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-white">
              View Franchise
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
);
