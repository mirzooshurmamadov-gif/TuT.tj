import React from 'react';
import type { TranslationBundle } from '../i18n/translations';
import { ASSETS } from '../data/universityData';
import { ResilientImage } from './ResilientImage';

interface EducationAndResearchSectionProps {
  t: TranslationBundle;
}

export const EducationAndResearchSection: React.FC<EducationAndResearchSectionProps> = ({ t }) => {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
              {t.education.sectionIndex}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
              {t.education.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.education.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {t.education.levels.map((level) => (
              <div
                key={level.index}
                className="p-6 rounded-xl bg-[#F8F9FB] border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#7F5F0B] tabular-nums">
                    {level.index}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1C36] mt-2">
                    {level.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-1">{level.duration}</p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{level.description}</p>
                </div>
                <p className="text-xs text-slate-500 pt-3 border-t border-slate-200">{level.note}</p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#0B1C36] text-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#E2BC56]">
                {t.education.creditSystemTitle}
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {t.education.creditSystemText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Science & Innovation Section */}
      <section id="research" className="py-20 lg:py-28 bg-[#081529] text-white border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-12">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#E2BC56] mb-2">
                {t.research.sectionIndex}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance">
                {t.research.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                {t.research.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.research.leadText}
              </p>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                {t.research.publicationsNote}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
                <ResilientImage
                  src={ASSETS.conferenceHall}
                  alt={t.research.title}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                  fallbackTitle={t.research.title}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.research.tracks.map((track) => (
              <div
                key={track.code}
                className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-3"
              >
                <span className="font-mono text-sm font-medium text-[#E2BC56] tabular-nums">
                  {track.code}.
                </span>
                <h3 className="text-base font-semibold text-white leading-snug">{track.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{track.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
