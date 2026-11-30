import React, { useState } from 'react';
import type { TranslationBundle } from '../i18n/translations';
import { ASSETS } from '../data/universityData';
import { ResilientImage } from './ResilientImage';
import { UniversityLogo } from './UniversityLogo';

interface AboutSectionProps {
  t: TranslationBundle;
}

type AboutTab = 'history' | 'mission' | 'leadership' | 'infrastructure';

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<AboutTab>('history');

  const tabs: Array<{ id: AboutTab; label: string }> = [
    { id: 'history', label: t.about.tabs.history },
    { id: 'mission', label: t.about.tabs.mission },
    { id: 'leadership', label: t.about.tabs.leadership },
    { id: 'infrastructure', label: t.about.tabs.infrastructure },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
            {t.about.sectionIndex}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
            {t.about.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label={t.about.title}
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F7] border border-slate-200 rounded-lg mb-10"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1C36] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#0B1C36] hover:bg-white/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Institutional Layout with Balanced Stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            {activeTab === 'history' && (
              <div className="space-y-8">
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed max-w-prose">
                  {t.about.history.lead}
                </p>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {t.about.history.milestones.map((item) => (
                    <div
                      key={item.year}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-3 font-mono text-lg font-medium text-[#7F5F0B] tabular-nums">
                        {item.year}
                      </div>
                      <div className="sm:col-span-9">
                        <h3 className="text-base font-semibold text-[#0B1C36]">{item.title}</h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{t.about.history.note}</p>
              </div>
            )}

            {activeTab === 'mission' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-[#F8F9FB] border border-slate-200">
                    <h3 className="font-serif text-xl font-semibold text-[#0B1C36] mb-3">
                      {t.about.mission.missionTitle}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {t.about.mission.missionText}
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-[#0B1C36] text-white">
                    <h3 className="font-serif text-xl font-semibold text-[#E2BC56] mb-3">
                      {t.about.mission.visionTitle}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {t.about.mission.visionText}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {t.about.mission.pillars.map((pillar) => (
                    <div key={pillar.code} className="py-4 flex items-start gap-4">
                      <span className="font-mono text-sm font-medium text-[#7F5F0B] tabular-nums pt-0.5">
                        {pillar.code}.
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-[#0B1C36]">{pillar.title}</h4>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{pillar.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'leadership' && (
              <div className="space-y-8">
                <div className="p-6 sm:p-8 rounded-xl bg-[#F8F9FB] border border-slate-200 flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-[#0B1C36] flex items-center justify-center shrink-0">
                    <UniversityLogo className="w-10 h-10" variant="light" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#7F5F0B] mb-1">
                      {t.about.leadership.rectorRole}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1C36]">
                      {t.about.leadership.rectorName}
                    </h3>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed max-w-xl">
                      {t.about.leadership.rectorBio}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#0B1C36] mb-4">
                    {t.about.leadership.viceRectorsTitle}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {t.about.leadership.viceRectors.map((vr) => (
                      <div
                        key={vr.role}
                        className="p-4 rounded-lg border border-slate-200 bg-white"
                      >
                        <div className="text-sm font-semibold text-[#0B1C36]">{vr.role}</div>
                        <div className="text-xs text-slate-500 mt-1">{vr.placeholder}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'infrastructure' && (
              <div className="space-y-6">
                <p className="text-base text-slate-700 leading-relaxed max-w-prose">
                  {t.about.infrastructure.lead}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {t.about.infrastructure.items.map((item) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-[#F8F9FB] border border-slate-200 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs text-[#7F5F0B] font-medium mb-1.5">
                          {item.status}
                        </div>
                        <h3 className="text-base font-semibold text-[#0B1C36]">{item.title}</h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={ASSETS.aboutLibrary}
                  alt={t.about.figureCaption}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                  fallbackTitle={t.meta.brandFull}
                />
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-slate-500">
                {t.about.figureCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
