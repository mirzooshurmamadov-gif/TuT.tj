import React from 'react';
import type { Faculty, Language } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { FACULTIES, OFFICIAL_CONTACTS } from '../data/universityData';
import { UniversityLogo } from './UniversityLogo';

interface FooterProps {
  lang: Language;
  t: TranslationBundle;
  onSelectFaculty: (faculty: Faculty) => void;
  onOpenApply: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  t,
  onSelectFaculty,
  onOpenApply,
}) => {
  return (
    <footer className="bg-[#061020] text-slate-300 pt-16 pb-10 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* University Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="inline-flex items-center gap-3">
              <UniversityLogo className="w-10 h-10 shrink-0" variant="light" />
              <div>
                <div className="font-serif text-base font-semibold text-white leading-tight">
                  {t.meta.brandFull}
                </div>
                <div className="text-[11px] tracking-wider text-[#E2BC56] mt-0.5">
                  {t.meta.brandEn}
                </div>
              </div>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-white mb-4">
              {t.footer.colNav}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-[#E2BC56] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-[#E2BC56] transition-colors">
                  {t.nav.education}
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-[#E2BC56] transition-colors">
                  {t.nav.research}
                </a>
              </li>
              <li>
                <a href="#students" className="hover:text-[#E2BC56] transition-colors">
                  {t.nav.students}
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#E2BC56] transition-colors">
                  {t.nav.news}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E2BC56] transition-colors">
                  {t.gallery.title}
                </a>
              </li>
            </ul>
          </div>

          {/* Faculties */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white mb-4">
              {t.footer.colFaculties}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FACULTIES.slice(0, 6).map((fac) => (
                <li key={fac.id}>
                  <button
                    type="button"
                    onClick={() => onSelectFaculty(fac)}
                    className="text-left hover:text-[#E2BC56] transition-colors cursor-pointer"
                  >
                    {fac.shortName[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Applicants & Contacts */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white mb-4">
                {t.footer.colApplicants}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#admissions" className="hover:text-[#E2BC56] transition-colors">
                    {t.footer.applicantLinks[0]}
                  </a>
                </li>
                <li>
                  <a href="#admissions" className="hover:text-[#E2BC56] transition-colors">
                    {t.footer.applicantLinks[1]}
                  </a>
                </li>
                <li>
                  <a href="#admissions" className="hover:text-[#E2BC56] transition-colors">
                    {t.footer.applicantLinks[2]}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenApply}
                    className="text-[#E2BC56] hover:underline font-medium cursor-pointer"
                  >
                    {t.footer.applicantLinks[3]}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-white mb-2.5">
                {t.footer.colContacts}
              </h3>
              <div className="text-xs text-slate-400 space-y-1.5 leading-relaxed">
                <p>{t.contacts.addressValue}</p>
                <p className="font-mono tabular-nums text-slate-300">
                  {OFFICIAL_CONTACTS.phones.join(' · ')}
                </p>
                <p>
                  <a href={`mailto:${OFFICIAL_CONTACTS.email}`} className="hover:text-[#E2BC56]">
                    {OFFICIAL_CONTACTS.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>
          <p className="max-w-xl">{t.footer.verifiedNote}</p>
        </div>
      </div>
    </footer>
  );
};
