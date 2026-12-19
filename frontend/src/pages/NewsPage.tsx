import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/news';
import type { NewsCategory } from '@/types';
import { NewsCard } from '@/components/News/NewsSection';
import { SectionHeading } from '@/components/common/SectionHeading';

const NEWS_CATEGORIES: NewsCategory[] = ['All', 'Latest', 'Teams', 'Players', 'Tournaments', 'Analysis'];

export const NewsPage: React.FC = () => {
  const [category, setCategory] = useState<NewsCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ARTICLES.filter((a) => {
      const cOk = category === 'All' || a.category === category;
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q);
      return cOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen bg-[#080B14] pb-24 pt-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="IPL Arena Editorial"
          title="News & Reports"
          subtitle="Latest stories, franchise analyses, and tournament features from across the league."
        />

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {NEWS_CATEGORIES.map((cat) => (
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

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#111827] px-4 py-2.5 lg:w-72">
            <Search className="h-4 w-4 text-[#00D4FF]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-transparent text-sm text-white placeholder-[#9CA3AF] outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => (
            <NewsCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};
