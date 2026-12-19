import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ExternalLink, Eye, Play, X } from 'lucide-react';
import { getFeaturedVideos } from '@/data/videos';
import { getMediaAsset } from '@/assets/media';
import type { VideoItem } from '@/types';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EASE_PREMIUM } from '@/animations/motion';

export const VideoCard: React.FC<{
  video: VideoItem;
  onSelect: (video: VideoItem) => void;
  index?: number;
}> = ({ video, onSelect, index = 0 }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const thumbSrc =
    video.thumbnailUrl && !imgFailed ? video.thumbnailUrl : getMediaAsset(video.thumbnailKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.3), ease: EASE_PREMIUM }}
      onClick={() => onSelect(video)}
      className="arena-card arena-card-hover group flex cursor-pointer flex-col overflow-hidden rounded-[24px]"
    >
      {/* Thumbnail */}
      <div className="keep-dark relative aspect-video w-full overflow-hidden bg-[#080B14]">
        {!imgLoaded && <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />}
        <img
          src={thumbSrc}
          alt={video.title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgFailed(true);
            setImgLoaded(true);
          }}
          className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/25 to-transparent" />

        {/* Category Pill */}
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#080B14]/75 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-[#00D4FF] backdrop-blur-md">
          {video.category}
        </span>

        {/* Duration Badge */}
        <span className="absolute bottom-3.5 right-3.5 rounded-md bg-black/80 px-2 py-0.5 font-grotesk text-[11px] font-bold text-white backdrop-blur-md">
          {video.duration}
        </span>

        {/* Animated Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#080B14]/65 text-white shadow-[0_0_32px_rgba(0,212,255,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#00D4FF] group-hover:bg-gradient-to-r group-hover:from-[#8B5CF6] group-hover:to-[#00D4FF] group-hover:text-[#080B14]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#00D4FF]">
            {video.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
            {video.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#9CA3AF]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3 w-3 text-[#8B5CF6]" />
            {video.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3 w-3 text-[#00D4FF]" />
            {video.views}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export const VideoModal: React.FC<{ video: VideoItem | null; onClose: () => void }> = ({
  video,
  onClose,
}) => (
  <AnimatePresence>
    {video && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#111827] shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="min-w-0 pr-4">
              <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-[#00D4FF]">
                Live from iplt20.com · {video.publishedAt}
              </span>
              <h3 className="truncate font-display text-lg font-bold text-white sm:text-xl">
                {video.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video preview"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <img
              src={video.thumbnailUrl || getMediaAsset(video.thumbnailKey)}
              alt={video.title}
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-6 text-center backdrop-blur-[2px]">
              <p className="mb-4 max-w-md text-sm text-[#E5E7EB]">
                Official IPL broadcasts play directly on iplt20.com to respect copyright.
              </p>
              <a
                href={video.externalUrl ?? 'https://www.iplt20.com/videos'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] px-6 py-3 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#080B14] transition hover:scale-105"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch on IPLT20.com
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="px-6 py-4 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
            {video.description}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const VideosSection: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videos = getFeaturedVideos();

  return (
    <section
      id="videos"
      className="relative border-t border-white/5 bg-[#080B14] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Live Feed · iplt20.com"
          title="Trending Videos"
          subtitle="Latest official IPL videos fetched from iplt20.com (Dec 2026 Auction & exclusive stories)."
          actionLabel="All Videos"
          actionTo="/videos"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, idx) => (
            <VideoCard key={video.id} video={video} onSelect={setActiveVideo} index={idx} />
          ))}
        </div>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
};
