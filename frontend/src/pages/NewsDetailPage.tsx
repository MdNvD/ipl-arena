import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getArticleBySlug, NEWS_ARTICLES } from '@/data/news';
import { getMediaAsset } from '@/assets/media';
import { NewsCard } from '@/components/News/NewsSection';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">Article Not Found</h1>
        <Link
          to="/news"
          className="mt-6 rounded-full bg-white px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#080B14]"
        >
          All News
        </Link>
      </div>
    );
  }

  const related = NEWS_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <article className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10">
        <Link
          to="/news"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#00D4FF]/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All News
        </Link>

        <span className="inline-block rounded-full border border-[#FBBF24]/40 bg-[#FBBF24]/15 px-3.5 py-1 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
          {article.category}
        </span>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          {article.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#9CA3AF]">
          <span className="font-semibold text-white">By {article.author}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
            {article.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#00D4FF]" />
            {article.readTime}
          </span>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-white/12">
          <img
            src={article.thumbnailUrl || getMediaAsset(article.thumbnailKey)}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-5 text-base leading-[1.8] text-[#D1D5DB] sm:text-lg">
          <p className="font-medium text-white">{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {article.externalUrl && (
          <div className="mt-10">
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] px-6 py-3 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#080B14] transition hover:scale-105"
            >
              Read Full Story on IPLT20.com
            </a>
          </div>
        )}
      </article>

      <div className="mx-auto mt-20 max-w-[1400px] border-t border-white/8 px-4 pt-14 sm:px-6 lg:px-10">
        <h2 className="mb-6 font-display text-2xl font-extrabold uppercase text-white">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((a, idx) => (
            <NewsCard key={a.id} article={a} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};
