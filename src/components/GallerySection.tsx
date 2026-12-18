import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryCategory, type GalleryPhoto } from '../data/bandarawelaData';
import {
  filterGalleryPhotos,
  getNextGalleryIndex,
  getPrevGalleryIndex,
} from '../utils/bandarawelaDataUtils';

const GALLERY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Photographs' },
  { id: 'bandarawela', label: 'Bandarawela' },
  { id: 'heritage', label: 'Temples & Heritage' },
  { id: 'tea', label: 'Tea Estates' },
  { id: 'highlands', label: 'Rail & Viewpoints' },
];

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = useMemo(() => filterGalleryPhotos(GALLERY_PHOTOS, category), [category]);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : getNextGalleryIndex(idx, photos.length)));
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : getPrevGalleryIndex(idx, photos.length)));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, showNext, showPrev]);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-emerald-700">
              04. Photography Archive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 text-balance sm:text-4xl">
              Highland Gallery · {photos.length} Authentic Photographs
            </h2>
            <p className="mt-3 text-base text-emerald-950/80">
              Verified Creative Commons and Free Art photography documenting Bandarawela town,
              Dowa Rock Temple, Uva tea plantations, and surrounding hill-country landmarks.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery photographs"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-emerald-950/10 bg-sage-50 p-1"
          >
            {GALLERY_FILTERS.map((opt) => {
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setCategory(opt.id);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    active
                      ? 'bg-forest-900 text-white'
                      : 'text-emerald-900/80 hover:bg-white hover:text-forest-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="masonry-gallery"
          className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4"
        >
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="gallery-card group relative break-inside-avoid overflow-hidden rounded-xl border border-emerald-950/10 bg-sage-50"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open full-screen preview of ${photo.title}`}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`gallery-card-img w-full object-cover ${
                    photo.aspect === 'portrait'
                      ? 'aspect-[3/4]'
                      : photo.aspect === 'square'
                        ? 'aspect-square'
                        : 'aspect-[4/3]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-forest-950/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] font-medium text-emerald-200">
                    {photo.categoryLabel} · {photo.location}
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold leading-snug">
                    {photo.title}
                  </p>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo preview: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="mx-auto flex max-h-[90vh] max-w-5xl flex-col items-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 w-full max-w-3xl text-center text-white">
              <p className="font-display text-xl font-semibold">{activePhoto.title}</p>
              <p className="mt-1 text-sm text-emerald-100/85">
                {activePhoto.location} · {activePhoto.photographer} ({activePhoto.license})
              </p>
              <p className="mt-1 font-mono text-xs text-emerald-200/70 tabular-nums">
                {(activeIndex ?? 0) + 1} / {photos.length} · Wikimedia Commons: {activePhoto.commonsFile}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
