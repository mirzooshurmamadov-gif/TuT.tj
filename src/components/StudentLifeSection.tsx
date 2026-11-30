import React, { useState } from 'react';
import type { TranslationBundle } from '../i18n/translations';
import { ASSETS } from '../data/universityData';
import { ResilientImage } from './ResilientImage';

interface StudentLifeSectionProps {
  t: TranslationBundle;
}

export const StudentLifeSection: React.FC<StudentLifeSectionProps> = ({ t }) => {
  const [activeTabId, setActiveTabId] = useState(t.students.tabs[0].id);

  const activeTab =
    t.students.tabs.find((tab) => tab.id === activeTabId) ?? t.students.tabs[0];

  const tabImages: Record<string, string> = {
    orgs: ASSETS.aiLab,
    sports: ASSETS.heroCampus,
    culture: ASSETS.designStudio,
    exchange: ASSETS.aboutLibrary,
  };

  return (
    <section id="students" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
            {t.students.sectionIndex}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
            {t.students.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.students.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.students.title}
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F7] border border-slate-200 rounded-lg mb-10"
        >
          {t.students.tabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1C36] text-white'
                    : 'text-slate-700 hover:text-[#0B1C36] hover:bg-white/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={tabImages[activeTab.id] || ASSETS.aboutLibrary}
                alt={activeTab.headline}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
                fallbackTitle={activeTab.label}
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1C36] text-balance">
              {activeTab.headline}
            </h3>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-prose">
              {activeTab.description}
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {activeTab.highlights.map((item, idx) => (
                <div key={idx} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-medium text-[#7F5F0B] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm sm:text-base text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
