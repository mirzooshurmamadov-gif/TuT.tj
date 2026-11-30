import React, { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { Language } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { UniversityLogo } from './UniversityLogo';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationBundle;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onChangeLang, t, onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#faculties', label: t.nav.faculties },
    { href: '#education', label: t.nav.education },
    { href: '#admissions', label: t.nav.admissions },
    { href: '#students', label: t.nav.students },
    { href: '#research', label: t.nav.research },
    { href: '#news', label: t.nav.news },
    { href: '#contacts', label: t.nav.contacts },
  ];

  const languages: Array<{ code: Language; label: string }> = [
    { code: 'tj', label: 'TJ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 text-slate-900 shadow-[0_2px_12px_rgba(11,28,54,0.06)]'
          : 'bg-[#0B1C36]/95 backdrop-blur-md border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Crest & Single-Line Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label={t.meta.brandFull}
        >
          <UniversityLogo
            className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105"
            variant={scrolled ? 'dark' : 'light'}
          />
          <span className="font-serif text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
            {t.meta.brandShort}
          </span>
        </a>

        {/* Zone 2: Single-Line Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] font-medium"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors duration-150 ${
                scrolled
                  ? 'text-slate-700 hover:text-[#0B1C36] hover:border-[#C49A2C]'
                  : 'text-slate-200 hover:text-white hover:border-[#C49A2C]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Search & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center p-0.5 rounded-md border text-xs font-medium ${
              scrolled
                ? 'bg-slate-100 border-slate-200'
                : 'bg-white/10 border-white/15'
            }`}
          >
            {languages.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`px-2 py-1 rounded-[4px] transition-colors whitespace-nowrap shrink-0 min-h-[28px] cursor-pointer ${
                    active
                      ? scrolled
                        ? 'bg-[#0B1C36] text-white'
                        : 'bg-[#C49A2C] text-[#061020] font-semibold'
                      : scrolled
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.nav.searchLabel}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-md border transition-colors cursor-pointer shrink-0 ${
              scrolled
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-[#0B1C36]'
                : 'border-white/15 text-slate-100 hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.nav.menuLabel}
            aria-expanded={mobileOpen}
            className={`xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border transition-colors cursor-pointer shrink-0 ${
              scrolled
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/15 text-slate-100 hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`xl:hidden border-t px-4 py-4 ${
            scrolled
              ? 'bg-white border-slate-200 text-slate-900'
              : 'bg-[#0B1C36] border-white/10 text-white'
          }`}
        >
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-w-3xl mx-auto">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  scrolled
                    ? 'hover:bg-slate-100 text-slate-800'
                    : 'hover:bg-white/10 text-slate-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
