import React, { useMemo, useState } from 'react';
import { VIDEOS } from '@/data/videos';
import type { VideoCategory, VideoItem } from '@/types';
import { VideoCard, VideoModal } from '@/components/Videos/VideosSection';
import { SectionHeading } from '@/components/common/SectionHeading';

const CATEGORIES: VideoCategory[] = [
  'All',
  'Match Highlights',
  'Best Moments',
  'Player Interviews',
  'Press Conferences',
  'Behind the Scenes',
];

export const VideosPage: React.FC = () => {
  const [category, setCategory] = useState<VideoCategory>('All');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? VIDEOS : VIDEOS.filter((v) => v.category === category)),
    [category]
  );

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Video Hub"
          title="Trending Videos"
          subtitle="Filter match highlights, tactical reels, and behind-the-scenes stories (authorized demonstration streams)."
        />

        <div className="no-scrollbar -mx-4 mb-8 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-grotesk text-xs font-bold transition ${
                category === cat
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-[#080B14]'
                  : 'border border-white/10 bg-[#111827] text-[#9CA3AF] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video, idx) => (
            <VideoCard key={video.id} video={video} onSelect={setActiveVideo} index={idx} />
          ))}
        </div>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};
