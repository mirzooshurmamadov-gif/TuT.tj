import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Faculty, Language, NewsArticle } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { FACULTIES, NEWS_ARTICLES } from '../data/universityData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationBundle;
  onSelectFaculty: (faculty: Faculty) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  lang,
  t,
  onSelectFaculty,
  onSelectArticle,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const sections = useMemo(
    () => [
      { id: '#about', label: t.nav.about, subtitle: t.about.subtitle },
      { id: '#faculties', label: t.nav.faculties, subtitle: t.faculties.subtitle },
      { id: '#education', label: t.nav.education, subtitle: t.education.subtitle },
      { id: '#admissions', label: t.nav.admissions, subtitle: t.admissions.subtitle },
      { id: '#students', label: t.nav.students, subtitle: t.students.subtitle },
      { id: '#research', label: t.nav.research, subtitle: t.research.subtitle },
      { id: '#news', label: t.nav.news, subtitle: t.news.subtitle },
      { id: '#gallery', label: t.gallery.title, subtitle: t.gallery.subtitle },
      { id: '#contacts', label: t.nav.contacts, subtitle: t.contacts.subtitle },
    ],
    [t]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const matchedFaculties = FACULTIES.filter((f) => {
      const text = [
        f.name[lang],
        f.description[lang],
        ...f.specialties.map((s) => `${s.code} ${s.name[lang]}`),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });

    const matchedNews = NEWS_ARTICLES.filter((n) =>
      `${n.title[lang]} ${n.summary[lang]}`.toLowerCase().includes(q)
    );

    const matchedSections = sections.filter((s) =>
      `${s.label} ${s.subtitle}`.toLowerCase().includes(q)
    );

    return { matchedFaculties, matchedNews, matchedSections };
  }, [query, lang, sections]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061020]/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.searchLabel}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.search.closeLabel}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5 space-y-5">
          {!results && (
            <p className="text-sm text-slate-500 py-4 text-center">{t.search.emptyPrompt}</p>
          )}

          {results &&
            results.matchedFaculties.length === 0 &&
            results.matchedNews.length === 0 &&
            results.matchedSections.length === 0 && (
              <p className="text-sm text-slate-500 py-6 text-center">{t.search.noResults}</p>
            )}

          {results && results.matchedFaculties.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
                {t.search.groups.faculties}
              </h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {results.matchedFaculties.map((fac) => (
                  <button
                    key={fac.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectFaculty(fac);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{fac.name[lang]}</div>
                      <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {fac.specialties.map((s) => s.name[lang]).join(' · ')}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results && results.matchedNews.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
                {t.search.groups.news}
              </h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {results.matchedNews.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(article);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{article.title[lang]}</div>
                      <div className="text-xs text-slate-500 mt-0.5 tabular-nums">{article.date}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results && results.matchedSections.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
                {t.search.groups.sections}
              </h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {results.matchedSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={sec.id}
                    onClick={onClose}
                    className="px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{sec.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{sec.subtitle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
