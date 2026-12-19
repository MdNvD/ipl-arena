import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div aria-hidden="true" className={`skeleton-shimmer rounded-lg ${className}`} />
);

export const MatchCardSkeleton: React.FC = () => (
  <div
    aria-hidden="true"
    className="arena-card flex h-full flex-col justify-between rounded-[22px] p-5"
  >
    <div className="mb-4 flex items-center justify-between gap-2">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-5 w-20 rounded-full" />
    </div>

    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-2.5 w-24" />
          </div>
        </div>
        <div className="space-y-1.5 text-right">
          <Skeleton className="ml-auto h-4 w-12" />
          <Skeleton className="ml-auto h-2.5 w-10" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="h-px flex-1 bg-white/8" />
        <Skeleton className="h-3 w-6" />
        <span className="h-px flex-1 bg-white/8" />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-2.5 w-24" />
          </div>
        </div>
        <div className="space-y-1.5 text-right">
          <Skeleton className="ml-auto h-4 w-12" />
          <Skeleton className="ml-auto h-2.5 w-10" />
        </div>
      </div>
    </div>

    <div className="mt-4 space-y-2 border-t border-white/8 pt-3.5">
      <Skeleton className="h-3.5 w-4/5" />
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-3 w-36" />
    </div>
  </div>
);

export const MatchDetailSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading official scorecard" className="space-y-6">
    {/* Innings switcher tabs skeleton */}
    <div className="flex flex-wrap gap-2">
      <Skeleton className="h-9 w-28 rounded-full" />
      <Skeleton className="h-9 w-36 rounded-full" />
      <Skeleton className="h-9 w-36 rounded-full" />
    </div>

    {/* Scorecard card skeleton */}
    <div className="arena-card space-y-7 rounded-[26px] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-11 w-11 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
        <div className="space-y-2 text-right">
          <Skeleton className="ml-auto h-7 w-20" />
          <Skeleton className="ml-auto h-3 w-14" />
        </div>
      </div>

      {/* Batting rows */}
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-36" />
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="grid grid-cols-12 items-center gap-3 border-b border-white/5 py-2.5"
          >
            <Skeleton className="col-span-4 h-4" />
            <Skeleton className="col-span-3 h-3" />
            <Skeleton className="col-span-1 h-4" />
            <Skeleton className="col-span-1 h-3" />
            <Skeleton className="col-span-1 h-3" />
            <Skeleton className="col-span-1 h-3" />
            <Skeleton className="col-span-1 h-3" />
          </div>
        ))}
      </div>

      {/* Fall of wickets */}
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-32" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} className="h-8 w-32 rounded-xl" />
          ))}
        </div>
      </div>

      {/* Bowling rows */}
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-36" />
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="grid grid-cols-12 items-center gap-3 border-b border-white/5 py-2.5"
          >
            <Skeleton className="col-span-5 h-4" />
            <Skeleton className="col-span-2 h-3" />
            <Skeleton className="col-span-1 h-3" />
            <Skeleton className="col-span-2 h-3" />
            <Skeleton className="col-span-2 h-3" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
