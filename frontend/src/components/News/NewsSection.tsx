import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { getFeaturedNews } from '@/data/news';
import { getMediaAsset } from '@/assets/media';
import type { NewsArticle } from '@/types';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EASE_PREMIUM } from '@/animations/motion';

export const NewsCard: React.FC<{ article: NewsArticle; index?: number }> = ({
  article,
  index = 0,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const thumbSrc =
    article.thumbnailUrl && !imgFailed ? article.thumbnailUrl : getMediaAsset(article.thumbnailKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.3), ease: EASE_PREMIUM }}
      className="arena-card arena-card-hover group flex h-full flex-col overflow-hidden rounded-[24px]"
    >
      <Link to={`/news/${article.slug}`} className="flex h-full flex-col">
        <div className="keep-dark relative aspect-[16/10] w-full overflow-hidden bg-[#080B14]">
          {!imgLoaded && <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />}
          <img
            src={thumbSrc}
            alt={article.title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgFailed(true);
              setImgLoaded(true);
            }}
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-108 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-transparent opacity-80" />
          <span className="absolute left-4 top-4 rounded-full border border-[#FBBF24]/40 bg-[#080B14]/75 px-3 py-1 font-grotesk text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBBF24] backdrop-blur-md">
            {article.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="mb-3 flex items-center gap-4 text-[11px] text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3 w-3 text-[#8B5CF6]" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-[#00D4FF]" />
                {article.readTime}
              </span>
            </div>

            <h3 className="line-clamp-2 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#00D4FF]">
              {article.title}
            </h3>
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#9CA3AF]">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
            <span className="text-xs font-medium text-[#CBD5E1]">{article.author}</span>
            <span className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#00D4FF]">
              Read More
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export const NewsSection: React.FC = () => {
  const articles = getFeaturedNews().slice(0, 3);

  return (
    <section
      id="news"
      className="relative border-t border-white/5 bg-[#0B0F1A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Live Feed · iplt20.com"
          title="Trending News"
          subtitle="Latest official announcements, retention updates, and IPL 2027 auction news from iplt20.com."
          actionLabel="All News"
          actionTo="/news"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
            <NewsCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
