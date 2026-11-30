import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, MapPin, X } from 'lucide-react';
import type { Faculty, FacultyCategory, Language } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { FACULTIES } from '../data/universityData';
import { FacultyArchitecturalVisual, ResilientImage } from './ResilientImage';

interface FacultiesSectionProps {
  lang: Language;
  t: TranslationBundle;
  selectedFaculty: Faculty | null;
  onSelectFaculty: (faculty: Faculty | null) => void;
  onApplyToFaculty: (facultyId: string) => void;
}

export const FacultiesSection: React.FC<FacultiesSectionProps> = ({
  lang,
  t,
  selectedFaculty,
  onSelectFaculty,
  onApplyToFaculty,
}) => {
  const [filter, setFilter] = useState<FacultyCategory>('all');

  const filters: Array<{ id: FacultyCategory; label: string }> = [
    { id: 'all', label: t.faculties.filters.all },
    { id: 'ict', label: t.faculties.filters.ict },
    { id: 'engineering', label: t.faculties.filters.engineering },
    { id: 'design', label: t.faculties.filters.design },
    { id: 'economics', label: t.faculties.filters.economics },
  ];

  const visibleFaculties = useMemo(() => {
    if (filter === 'all') return FACULTIES;
    return FACULTIES.filter((f) => f.category === filter);
  }, [filter]);

  return (
    <section id="faculties" className="py-20 lg:py-28 bg-[#F8F9FB] border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
              {t.faculties.sectionIndex}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
              {t.faculties.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.faculties.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.faculties.title}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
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
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFaculties.map((faculty) => (
            <article
              key={faculty.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(11,28,54,0.08)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1C36] relative">
                {faculty.image ? (
                  <ResilientImage
                    src={faculty.image}
                    alt={faculty.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={faculty.shortName[lang]}
                  />
                ) : (
                  <FacultyArchitecturalVisual
                    motif={faculty.svgMotif}
                    title={faculty.name[lang]}
                  />
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-mono tabular-nums text-[#7F5F0B] font-medium">
                      {faculty.specialties.length} {t.faculties.specialtiesCountLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{faculty.shortName[lang]}</span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#0B1C36] leading-snug">
                    {faculty.name[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {faculty.description[lang]}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                    {faculty.specialties.slice(0, 2).map((spec) => (
                      <div key={spec.code} className="flex items-baseline gap-2 text-xs text-slate-700">
                        <span className="font-mono text-slate-400 shrink-0 tabular-nums">
                          {spec.code}
                        </span>
                        <span className="line-clamp-1">{spec.name[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectFaculty(faculty)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.faculties.detailsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onApplyToFaculty(faculty.id)}
                    className="text-xs sm:text-sm font-medium text-[#7F5F0B] hover:text-[#0B1C36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.faculties.applyBtn}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Faculty Details Modal */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 bg-[#061020]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedFaculty.name[lang]}
          onClick={() => onSelectFaculty(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#0B1C36] text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#E2BC56] font-medium mb-1">
                  {selectedFaculty.shortName[lang]}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                  {selectedFaculty.name[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectFaculty(null)}
                aria-label={t.faculties.closeLabel}
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedFaculty.description[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 py-3 border-y border-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#7F5F0B]" />
                  {selectedFaculty.location[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#7F5F0B]" />
                  {selectedFaculty.deanPlaceholder[lang]}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0B1C36] mb-3">
                  {t.faculties.modalSpecialtiesTitle}
                </h4>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {selectedFaculty.specialties.map((spec) => (
                    <div
                      key={spec.code}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#0B1C36]">
                          {spec.name[lang]}
                        </div>
                        <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                          <span className="font-mono tabular-nums">{spec.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t.faculties.modalDegreeLabels[spec.degree]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spec.duration[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spec.format[lang]}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8F9FB] border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onSelectFaculty(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-white cursor-pointer"
              >
                {t.faculties.closeLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selectedFaculty.id;
                  onSelectFaculty(null);
                  onApplyToFaculty(id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white text-sm font-medium cursor-pointer"
              >
                <span>{t.faculties.applyBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
