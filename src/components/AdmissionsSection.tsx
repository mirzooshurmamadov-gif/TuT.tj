import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  Info,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import type { AdmissionApplicationDraft, Language } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { FACULTIES, OFFICIAL_CONTACTS } from '../data/universityData';
import { submitAdmissionApplication } from '../services/universityApi';

interface AdmissionsSectionProps {
  lang: Language;
  t: TranslationBundle;
  modalOpen: boolean;
  preselectedFacultyId: string;
  onOpenModal: (facultyId?: string) => void;
  onCloseModal: () => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({
  lang,
  t,
  modalOpen,
  preselectedFacultyId,
  onOpenModal,
  onCloseModal,
}) => {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Application draft form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [facultyId, setFacultyId] = useState(preselectedFacultyId || FACULTIES[0].id);
  const [degreeLevel, setDegreeLevel] = useState<'bachelor' | 'master' | 'phd'>('bachelor');
  const [studyFormat, setStudyFormat] = useState<'fulltime' | 'distance'>('fulltime');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [savedDraft, setSavedDraft] = useState<AdmissionApplicationDraft | null>(null);

  const activeFaculty = useMemo(
    () => FACULTIES.find((f) => f.id === facultyId) ?? FACULTIES[0],
    [facultyId]
  );

  const [specialtyCode, setSpecialtyCode] = useState(activeFaculty.specialties[0]?.code ?? '');

  React.useEffect(() => {
    if (preselectedFacultyId) {
      setFacultyId(preselectedFacultyId);
      const found = FACULTIES.find((f) => f.id === preselectedFacultyId);
      if (found?.specialties[0]) {
        setSpecialtyCode(found.specialties[0].code);
      }
    }
  }, [preselectedFacultyId]);

  const handleFacultyChange = (nextId: string) => {
    setFacultyId(nextId);
    const found = FACULTIES.find((f) => f.id === nextId);
    if (found?.specialties[0]) {
      setSpecialtyCode(found.specialties[0].code);
    }
  };

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (cleanName.length < 2 || cleanPhone.length < 6 || !emailValid) {
      setFormError(t.admissions.modal.validationError);
      return;
    }

    setSubmitting(true);
    const result = await submitAdmissionApplication({
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      facultyId,
      specialtyCode,
      degreeLevel,
      studyFormat,
      notes: notes.trim(),
    });
    setSubmitting(false);

    if (result.ok) {
      setSavedDraft(result.record);
    } else {
      setFormError(result.error || t.admissions.modal.validationError);
    }
  };

  const resetDraft = () => {
    setSavedDraft(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setFormError('');
  };

  const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;

  return (
    <section id="admissions" className="py-20 lg:py-28 bg-[#F8F9FB] border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Prominent CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
              {t.admissions.sectionIndex}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
              {t.admissions.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.admissions.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal()}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm self-start lg:self-auto"
          >
            <span>{t.admissions.applyCta}</span>
            <ArrowRight className="w-4 h-4 text-[#E2BC56]" />
          </button>
        </div>

        {/* 4-Step Application Process */}
        <div className="mb-12">
          <h3 className="text-base font-semibold text-[#0B1C36] mb-5">{t.admissions.stepsTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.admissions.steps.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col gap-2.5"
              >
                <span className="font-mono text-sm font-medium text-[#7F5F0B] tabular-nums">
                  {s.step}.
                </span>
                <h4 className="text-base font-semibold text-[#0B1C36]">{s.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements + Interactive Documents Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1C36] mb-5">
              {t.admissions.requirementsTitle}
            </h3>
            <ul className="divide-y divide-slate-100">
              {t.admissions.requirements.map((req, i) => (
                <li key={i} className="py-3.5 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono text-xs text-[#7F5F0B] tabular-nums pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="text-sm font-semibold text-[#0B1C36] mb-2">
                {t.admissions.deskTitle}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#7F5F0B] shrink-0" />
                <span>{t.admissions.deskAddress}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h3 className="font-serif text-2xl font-semibold text-[#0B1C36]">
                {t.admissions.documentsTitle}
              </h3>
              <span className="font-mono text-xs text-[#7F5F0B] tabular-nums shrink-0">
                {completedDocsCount} / {t.admissions.documents.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mb-5">{t.admissions.documentsNote}</p>

            <div className="space-y-2.5">
              {t.admissions.documents.map((doc, idx) => {
                const checked = Boolean(checkedDocs[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDoc(idx)}
                    aria-pressed={checked}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                      checked
                        ? 'bg-[#0B1C36]/5 border-[#0B1C36]/30 text-[#0B1C36]'
                        : 'bg-[#F8F9FB] border-slate-200 text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-[#0B1C36] border-[#0B1C36] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className={`text-sm leading-snug ${checked ? 'line-through opacity-75' : ''}`}>
                      {doc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dates + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1C36] mb-2">
              {t.admissions.datesTitle}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-5">
              {t.admissions.datesPlaceholderNotice}
            </p>
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {t.admissions.dates.map((item) => (
                <div key={item.period} className="py-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7F5F0B] font-medium">
                    <span className="font-mono tabular-nums">{item.period}</span>
                    <span>{item.status}</span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1C36] mt-1">{item.milestone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
            <h3 className="font-serif text-2xl font-semibold text-[#0B1C36] mb-5">
              {t.admissions.faqTitle}
            </h3>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {t.admissions.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#0B1C36]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-slate-600 leading-relaxed pr-6">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Application Draft Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061020]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.admissions.modal.title}
          onClick={onCloseModal}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#0B1C36] text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#E2BC56]" />
                <h3 className="font-serif text-xl font-semibold">{t.admissions.modal.title}</h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label={t.admissions.modal.cancelBtn}
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* Honest Frontend/Backend Transparency Notice */}
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm flex items-start gap-3">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{t.admissions.modal.honestBanner}</p>
              </div>

              {savedDraft ? (
                <div className="space-y-5">
                  <div className="p-5 rounded-xl bg-[#F8F9FB] border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-serif text-xl font-semibold text-[#0B1C36]">
                        {t.admissions.modal.savedTitle}
                      </h4>
                      <span className="font-mono text-xs text-[#7F5F0B] tabular-nums">
                        {savedDraft.id}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {savedDraft.mode === 'backend_submitted'
                        ? t.admissions.modal.savedBackendNotice
                        : t.admissions.modal.savedDraftNotice}
                    </p>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs sm:text-sm">
                      <div>
                        <dt className="text-slate-500">{t.admissions.modal.fullName}</dt>
                        <dd className="font-medium text-slate-900">{savedDraft.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">{t.admissions.modal.phone}</dt>
                        <dd className="font-medium text-slate-900 tabular-nums">{savedDraft.phone}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">{t.admissions.modal.faculty}</dt>
                        <dd className="font-medium text-slate-900">
                          {FACULTIES.find((f) => f.id === savedDraft.facultyId)?.shortName[lang]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">{t.admissions.modal.specialty}</dt>
                        <dd className="font-medium text-slate-900 font-mono tabular-nums">
                          {savedDraft.specialtyCode}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>{t.admissions.modal.printBtn}</span>
                    </button>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={resetDraft}
                        className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#0B1C36] hover:bg-slate-100 cursor-pointer"
                      >
                        {t.admissions.modal.newDraftBtn}
                      </button>
                      <a
                        href={OFFICIAL_CONTACTS.website}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2.5 rounded-lg bg-[#0B1C36] text-white text-sm font-medium hover:bg-[#11284B]"
                      >
                        tut.tj
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+992 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.faculty}
                      </label>
                      <select
                        value={facultyId}
                        onChange={(e) => handleFacultyChange(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-[#0B1C36] focus:outline-none"
                      >
                        {FACULTIES.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.specialty}
                      </label>
                      <select
                        value={specialtyCode}
                        onChange={(e) => setSpecialtyCode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-[#0B1C36] focus:outline-none"
                      >
                        {activeFaculty.specialties.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.code} — {s.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.degree}
                      </label>
                      <select
                        value={degreeLevel}
                        onChange={(e) =>
                          setDegreeLevel(e.target.value as 'bachelor' | 'master' | 'phd')
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-[#0B1C36] focus:outline-none"
                      >
                        <option value="bachelor">{t.faculties.modalDegreeLabels.bachelor}</option>
                        <option value="master">{t.faculties.modalDegreeLabels.master}</option>
                        <option value="phd">{t.faculties.modalDegreeLabels.phd}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.format}
                      </label>
                      <select
                        value={studyFormat}
                        onChange={(e) =>
                          setStudyFormat(e.target.value as 'fulltime' | 'distance')
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-[#0B1C36] focus:outline-none"
                      >
                        <option value="fulltime">{t.admissions.modal.formatFulltime}</option>
                        <option value="distance">{t.admissions.modal.formatDistance}</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {t.admissions.modal.notes}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onCloseModal}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {t.admissions.modal.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-5 py-2.5 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
                    >
                      {t.admissions.modal.submitBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
