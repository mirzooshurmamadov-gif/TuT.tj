import React, { useState } from 'react';
import { ExternalLink, Globe, Info, Mail, MapPin, Phone, ZoomIn, ZoomOut } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { OFFICIAL_CONTACTS } from '../data/universityData';
import { submitContactInquiry } from '../services/universityApi';

interface ContactsSectionProps {
  t: TranslationBundle;
}

export const ContactsSection: React.FC<ContactsSectionProps> = ({ t }) => {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(
    t.contacts.landmarks[0]?.id ?? 'main-building'
  );
  const [mapZoom, setMapZoom] = useState<number>(1);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [sending, setSending] = useState(false);

  const selectedLandmark =
    t.contacts.landmarks.find((l) => l.id === selectedLandmarkId) ?? t.contacts.landmarks[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMessage('');

    if (name.trim().length < 2 || contact.trim().length < 4 || message.trim().length < 5) {
      setError(t.contacts.formValidation);
      return;
    }

    setSending(true);
    const res = await submitContactInquiry({
      fullName: name.trim(),
      contact: contact.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSending(false);

    if (res.ok) {
      setStatusMessage(
        res.backendConnected ? t.contacts.formSuccessBackend : t.contacts.formSuccessDraft
      );
      setName('');
      setContact('');
      setSubject('');
      setMessage('');
    } else {
      setError(res.error || t.contacts.formValidation);
    }
  };

  return (
    <section id="contacts" className="py-20 lg:py-28 bg-[#F8F9FB]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
            {t.contacts.sectionIndex}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
            {t.contacts.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.contacts.subtitle}
          </p>
        </div>

        {/* Verified Contacts + Interactive Campus Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-white border border-slate-200 flex flex-col justify-between gap-6">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs font-medium text-[#7F5F0B] flex items-center gap-2 mb-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>{t.contacts.addressLabel}</span>
                </dt>
                <dd className="text-sm sm:text-base font-medium text-[#0B1C36] leading-relaxed">
                  {t.contacts.addressValue}
                </dd>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <dt className="text-xs font-medium text-[#7F5F0B] flex items-center gap-2 mb-1.5">
                  <Phone className="w-4 h-4" />
                  <span>{t.contacts.phonesLabel}</span>
                </dt>
                <dd className="space-y-1">
                  {OFFICIAL_CONTACTS.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="block text-sm sm:text-base font-mono font-medium text-[#0B1C36] hover:text-[#7F5F0B] tabular-nums"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <dt className="text-xs font-medium text-[#7F5F0B] flex items-center gap-2 mb-1.5">
                  <Mail className="w-4 h-4" />
                  <span>{t.contacts.emailLabel}</span>
                </dt>
                <dd>
                  <a
                    href={`mailto:${OFFICIAL_CONTACTS.email}`}
                    className="text-sm sm:text-base font-medium text-[#0B1C36] hover:text-[#7F5F0B]"
                  >
                    {OFFICIAL_CONTACTS.email}
                  </a>
                </dd>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <dt className="text-xs font-medium text-[#7F5F0B] flex items-center gap-2 mb-1.5">
                  <Globe className="w-4 h-4" />
                  <span>{t.contacts.websiteLabel}</span>
                </dt>
                <dd className="flex flex-wrap items-center gap-4">
                  <a
                    href={OFFICIAL_CONTACTS.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#0B1C36] hover:text-[#7F5F0B]"
                  >
                    <span>tut.tj</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-3">{t.contacts.socialLabel}</p>
              <div className="flex flex-wrap items-center gap-2">
                {['Telegram', 'Facebook', 'Instagram', 'YouTube'].map((network) => (
                  <a
                    key={network}
                    href={OFFICIAL_CONTACTS.website}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-md border border-slate-200 bg-[#F8F9FB] hover:bg-[#0B1C36] hover:text-white hover:border-[#0B1C36] text-xs font-medium text-slate-700 transition-colors"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Campus Map */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#0B1C36] text-white flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  {t.contacts.mapTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">{t.contacts.mapSubtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out map"
                  className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in map"
                  className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive SVG Architectural District Plan */}
            <div className="relative h-[280px] sm:h-[310px] rounded-xl overflow-hidden border border-white/15 bg-[#071428]">
              <div
                className="w-full h-full transition-transform duration-200 origin-center relative"
                style={{ transform: `scale(${mapZoom})` }}
              >
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label={t.contacts.mapTitle}
                >
                  <defs>
                    <pattern id="campus-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="600" height="320" fill="url(#campus-grid)" />
                  {/* N. Karabaev Avenue */}
                  <path d="M 0 262 L 600 245" stroke="#1E3A63" strokeWidth="18" />
                  <path d="M 0 262 L 600 245" stroke="#C49A2C" strokeWidth="1.2" strokeDasharray="8 6" />
                  <text x="24" y="290" fill="rgba(226,232,240,0.65)" fontSize="11" fontFamily="monospace">
                    пр. Негмата Карабаева · 63/3
                  </text>
                  {/* Campus Courtyard & Buildings */}
                  <rect x="110" y="65" width="380" height="165" rx="8" stroke="rgba(196,154,44,0.35)" strokeDasharray="4 4" />
                  <rect x="235" y="108" width="90" height="58" rx="4" fill="#132D54" stroke="#64748B" />
                  <rect x="370" y="84" width="80" height="52" rx="4" fill="#132D54" stroke="#64748B" />
                  <rect x="128" y="132" width="76" height="58" rx="4" fill="#132D54" stroke="#64748B" />
                  <rect x="335" y="176" width="82" height="44" rx="4" fill="#132D54" stroke="#64748B" />
                </svg>

                {t.contacts.landmarks.map((lm) => {
                  const active = lm.id === selectedLandmark?.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(lm.id)}
                      style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                      aria-label={lm.title}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform cursor-pointer ${
                        active
                          ? 'bg-[#C49A2C] text-[#061020] scale-115 shadow-lg ring-4 ring-[#C49A2C]/30'
                          : 'bg-white text-[#0B1C36] hover:scale-110'
                      }`}
                    >
                      {lm.code}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedLandmark && (
              <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-[#E2BC56] tabular-nums">
                    {selectedLandmark.code} · {selectedLandmark.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1">
                    {selectedLandmark.detail}
                  </p>
                </div>
                <a
                  href={OFFICIAL_CONTACTS.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2BC56] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{t.contacts.openExternalMap}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Contact Inquiry Form */}
        <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#0B1C36]">
                {t.contacts.formTitle}
              </h3>
              <div className="p-3.5 rounded-lg bg-[#F8F9FB] border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-[#7F5F0B] shrink-0 mt-0.5" />
                <span>{t.contacts.formNotice}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-4">
              {error && (
                <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
                  {error}
                </div>
              )}
              {statusMessage && (
                <div role="status" className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900">
                  {statusMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    {t.contacts.formName}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    {t.contacts.formContact}
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.contacts.formSubject}
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.contacts.formMessage}
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0B1C36] focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={sending}
                  className="px-6 py-2.5 rounded-lg bg-[#0B1C36] hover:bg-[#11284B] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {t.contacts.formSubmit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
