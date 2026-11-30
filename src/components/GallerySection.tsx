import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryCategory, Language } from '../types/university';
import type { TranslationBundle } from '../i18n/translations';
import { GALLERY_PHOTOS } from '../data/universityData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  lang: Language;
  t: TranslationBundle;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, t }) => {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters: Array<{ id: GalleryCategory; label: string }> = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'campus', label: t.gallery.filters.campus },
    { id: 'library', label: t.gallery.filters.library },
    { id: 'labs', label: t.gallery.filters.labs },
    { id: 'studios', label: t.gallery.filters.studios },
    { id: 'events', label: t.gallery.filters.events },
  ];

  const visiblePhotos = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7F5F0B] mb-2">
              {t.gallery.sectionIndex}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1C36] text-balance">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.gallery.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.gallery.title}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F7] border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B1C36] text-white'
                      : 'text-slate-600 hover:text-[#0B1C36] hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group text-left rounded-xl overflow-hidden border border-slate-200 bg-[#F8F9FB] flex flex-col cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C49A2C] ${
                idx === 0 && visiblePhotos.length >= 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#0B1C36] ${
                  idx === 0 && visiblePhotos.length >= 4 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={photo.title[lang]}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061020]/80 via-[#061020]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                  aria-hidden="true"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#061020]/70 text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <p className="text-xs text-[#E2BC56] mb-1">{photo.location[lang]}</p>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                    {photo.title[lang]}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#061020]/92 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-5xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="font-mono text-xs text-slate-300 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')} · {activePhoto.location[lang]}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLabel}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-[#0B1C36] border border-white/15 aspect-[16/10] max-h-[72vh] flex items-center justify-center">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                className="w-full h-full object-contain"
                fallbackTitle={activePhoto.title[lang]}
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label={t.gallery.prevLabel}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#061020]/80 hover:bg-[#061020] border border-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    aria-label={t.gallery.nextLabel}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#061020]/80 hover:bg-[#061020] border border-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="text-white">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                {activePhoto.title[lang]}
              </h3>
              <p className="text-sm text-slate-300 mt-1">{activePhoto.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
