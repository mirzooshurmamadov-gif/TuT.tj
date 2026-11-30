import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { ASSETS } from '../data/universityData';

interface HeroSectionProps {
  t: TranslationBundle;
  onApplyClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t, onApplyClick }) => {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.22, 120);
          setParallaxY(offset);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative bg-[#061020] text-white overflow-hidden">
      {/* Full-Screen Campus Visual Frame */}
      <div className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
        >
          <img
            src={ASSETS.heroCampus}
            alt={t.meta.brandFull}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061020]/92 via-[#0B1C36]/75 to-[#0B1C36]/38"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061020] via-transparent to-[#061020]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#E2BC56] mb-4">
              {t.hero.kicker}
            </p>

            <div className="space-y-1.5 mb-5">
              <p className="text-sm sm:text-base font-semibold tracking-wide text-white/95">
                {t.hero.titleRu}
              </p>
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-slate-300">
                {t.hero.titleEn}
              </p>
            </div>

            <h1 className="font-serif text-[clamp(2.35rem,4.4vw,4.15rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance mb-6">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-9">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApplyClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C49A2C] hover:bg-[#D4AA3A] text-[#061020] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-black/25"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Institutional Operational Utility Ribbon */}
      <div className="relative z-10 bg-[#0A172D] border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">{t.hero.ribbon.foundedLabel}</span>
            <span className="text-sm font-medium text-white mt-0.5 tabular-nums">
              {t.hero.ribbon.foundedValue}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">{t.hero.ribbon.campusLabel}</span>
            <span className="text-sm font-medium text-white mt-0.5">
              {t.hero.ribbon.campusValue}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">{t.hero.ribbon.portalLabel}</span>
            <a
              href="https://tut.tj"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#E2BC56] hover:underline mt-0.5 w-fit"
            >
              {t.hero.ribbon.portalValue}
            </a>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">{t.hero.ribbon.admissionsLabel}</span>
            <span className="text-sm font-medium text-slate-200 mt-0.5">
              {t.hero.ribbon.admissionsValue}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
