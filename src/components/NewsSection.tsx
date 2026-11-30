import React, { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { Language, NewsArticle, NewsCategory } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { NEWS_ARTICLES } from '../data/universityData';
import { ResilientImage } from './ResilientImage';

interface NewsSectionProps {
  lang: Language;
  t: TranslationBundle;
  selectedArticle: NewsArticle | null;
  onSelectArticle: (article: NewsArticle | null) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  lang,
  t,
  selectedArticle,
  onSelectArticle,
}) => {
  const [filter, setFilter] = useState<NewsCategory>('all');

  const filters: Array<{ id: NewsCategory; label: string }> = [
    { id: 'all', label: t.news.filters.all },
    { id: 'university', label: t.news.filters.university },
    { id: 'conference', label: t.news.filters.conference },
    { id: 'students', label: t.news.filters.students },
    { id: 'international', label: t.news.filters.international },
    { id: 'announcement', label: t.news.filters.announcement },
  ];

  const visibleArticles = useMemo(() => {
    if (filter === 'all') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((a) => a.category === filter);
  }, [filter]);

  const leadArticle = visibleArticles[0];
  const secondaryArticles = visibleArticles.slice(1);

  return (
    <section id="news" className="py-20 lg:py-28 bg-[#F8F9FB] border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-6">
          <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
            {t.news.sectionIndex}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
            {t.news.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.news.subtitle}
          </p>
        </div>

        <p className="text-xs text-slate-500 mb-8 max-w-3xl">{t.news.placeholderBanner}</p>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label={t.news.title}
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg mb-10"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1C36] text-white'
                    : 'text-slate-600 hover:text-[#0B1C36] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Editorial 3-Tier Salience Layout */}
        {leadArticle && (
          <div className="space-y-8">
            <article className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 relative min-h-[260px] bg-slate-100">
                <ResilientImage
                  src={leadArticle.image}
                  alt={leadArticle.title[lang]}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                  fallbackTitle={t.news.filters[leadArticle.category]}
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                    <span className="font-medium text-[#7F5F0B]">
                      {t.news.filters[leadArticle.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time className="font-mono tabular-nums">{leadArticle.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime[lang]}</span>
                    {leadArticle.isPlaceholderTemplate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t.news.templateTag}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1C36] leading-snug">
                    {leadArticle.title[lang]}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {leadArticle.summary[lang]}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>{t.news.readMore}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {secondaryArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {secondaryArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full bg-[#0B1C36] overflow-hidden">
                        <ResilientImage
                          src={article.image}
                          alt={article.title[lang]}
                          className="w-full h-full object-cover"
                          fallbackTitle={t.news.filters[article.category]}
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                          <span className="font-medium text-[#7F5F0B]">
                            {t.news.filters[article.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time className="font-mono tabular-nums">{article.date}</time>
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-[#0B1C36] leading-snug">
                          {article.title[lang]}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {article.summary[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1C36] hover:text-[#7F5F0B] transition-colors cursor-pointer"
                      >
                        <span>{t.news.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#061020]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title[lang]}
          onClick={() => onSelectArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-[#7F5F0B]">
                  {t.news.filters[selectedArticle.category]}
                </span>
                <span aria-hidden="true">·</span>
                <time className="font-mono tabular-nums">{selectedArticle.date}</time>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.author[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                aria-label={t.news.closeLabel}
                className="w-8 h-8 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {selectedArticle.image && (
                <div className="aspect-[16/9] rounded-lg overflow-hidden border border-slate-200">
                  <ResilientImage
                    src={selectedArticle.image}
                    alt={selectedArticle.title[lang]}
                    className="w-full h-full object-cover"
                    fallbackTitle={selectedArticle.title[lang]}
                  />
                </div>
              )}

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1C36] leading-snug">
                {selectedArticle.title[lang]}
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
                <p className="font-medium text-slate-900">{selectedArticle.summary[lang]}</p>
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para[lang]}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
