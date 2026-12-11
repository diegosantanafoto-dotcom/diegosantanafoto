import React, { useState, useEffect } from 'react';
import { LATEST_JOURNAL_SESSION } from '../data/journalData';
import type { PortfolioItem } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LatestSessionBlogProps {
  onOpenBooking: (type?: string) => void;
}

export const LatestSessionBlog: React.FC<LatestSessionBlogProps> = ({ onOpenBooking }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const session = LATEST_JOURNAL_SESSION;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % session.slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, session.slides.length]);

  const currentSlide = session.slides[slideIndex];

  const handlePrevSlide = () => {
    setIsAutoPlaying(false);
    setSlideIndex((prev) => (prev === 0 ? session.slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setIsAutoPlaying(false);
    setSlideIndex((prev) => (prev === session.slides.length - 1 ? 0 : prev + 1));
  };

  const galleryAsPortfolioItems: PortfolioItem[] = session.galleryImages.map((imgUrl, idx) => ({
    id: `journal-bolsos-${idx + 1}`,
    title: isDe ? session.titleDe : session.titleEn,
    category: 'marcas',
    categoryLabel: isDe ? 'Aktuell' : 'Latest',
    client: 'Diego Santana Foto',
    year: '2026',
    location: isDe ? session.locationDe : session.locationEn,
    imageUrl: imgUrl,
    aspectRatioClass: 'aspect-auto',
    description: isDe ? session.storyDe[0] : session.storyEn[0],
    exif: {
      camera: 'Lumix S5II / Full Frame',
      lens: '50mm f/1.4 & 24-70mm f/2.8',
      aperture: 'f/2.2',
      shutterSpeed: '1/1000s',
      iso: 'ISO 100',
      lighting: isDe ? 'Tageslicht & Reflektor' : 'Natural Daylight & Reflector'
    }
  }));

  const openSlideInLightbox = (imgUrl: string) => {
    const idx = session.galleryImages.indexOf(imgUrl);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const activeLightboxItem = lightboxIndex !== null ? galleryAsPortfolioItems[lightboxIndex] : null;

  return (
    <div className="space-y-16">
      {/* BLOG HEADER & EXPERIENCE NARRATIVE */}
      <div className="max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#966B4D]">
          <span>{isDe ? session.dateDe : session.dateEn}</span>
          <span className="text-gray-300">•</span>
          <span className="text-[#666670]">{isDe ? session.locationDe : session.locationEn}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F0F12] font-outfit tracking-tight leading-tight">
          {isDe ? session.titleDe : session.titleEn}{' '}
          <span className="block font-editorial-italic font-normal text-[#966B4D] text-2xl sm:text-4xl mt-1">
            {isDe ? session.subtitleDe : session.subtitleEn}
          </span>
        </h1>

        <div className="space-y-4 text-sm sm:text-base font-sans text-[#666670] font-light leading-relaxed">
          {(isDe ? session.storyDe : session.storyEn).map((paragraph, pIdx) => (
            <p key={pIdx}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* LARGE HORIZONTAL SLIDESHOW (7 VARIED MODELS & CLASSIC VEHICLES) */}
      <div className="space-y-4">
        <div className="relative w-full aspect-[3/2] max-h-[78vh] bg-[#0F0F12] overflow-hidden shadow-2xl group">
          <img
            src={currentSlide.imageUrl}
            alt={isDe ? currentSlide.captionDe : currentSlide.captionEn}
            onClick={() => openSlideInLightbox(currentSlide.imageUrl)}
            className="w-full h-full object-cover transition-opacity duration-500 cursor-zoom-in"
          />

          {/* TOP CONTROLS OVERLAY */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="bg-black/65 backdrop-blur-md text-white px-3.5 py-1.5 text-[11px] font-sans font-bold uppercase tracking-widest pointer-events-auto">
              {String(slideIndex + 1).padStart(2, '0')} / {String(session.slides.length).padStart(2, '0')}
            </span>

            <div className="flex items-center space-x-2 pointer-events-auto">
              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="p-2 bg-black/65 hover:bg-[#966B4D] text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                title={isAutoPlaying ? 'Pause' : 'Play'}
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => openSlideInLightbox(currentSlide.imageUrl)}
                className="p-2 bg-black/65 hover:bg-[#966B4D] text-white backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Open full view"
                title={isDe ? 'Vollbild öffnen' : 'Open full screen'}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* LEFT / RIGHT ARROWS */}
          <button
            onClick={handlePrevSlide}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-[#966B4D] text-[#0F0F12] hover:text-white transition-all shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNextSlide}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-[#966B4D] text-[#0F0F12] hover:text-white transition-all shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* BOTTOM CAPTION BAR */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 sm:p-8 flex items-end justify-between pointer-events-none">
            <p className="text-xs sm:text-sm font-sans text-white font-medium tracking-wide">
              {isDe ? currentSlide.captionDe : currentSlide.captionEn}
            </p>
          </div>
        </div>

        {/* SLIDESHOW HORIZONTAL THUMBNAIL STRIP */}
        <div className="grid grid-cols-7 gap-2 sm:gap-3">
          {session.slides.map((slide, idx) => (
            <button
              key={slide.imageUrl}
              onClick={() => {
                setIsAutoPlaying(false);
                setSlideIndex(idx);
              }}
              className={`aspect-[3/2] overflow-hidden border-2 transition-all cursor-pointer ${
                idx === slideIndex
                  ? 'border-[#966B4D] opacity-100 scale-[1.02]'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
              aria-label={`Slide ${idx + 1}`}
            >
              <img
                src={slide.imageUrl}
                alt={isDe ? slide.captionDe : slide.captionEn}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* FULL SESSION OPTIMIZED GALLERY BELOW */}
      <div className="space-y-8 pt-6 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#966B4D]">
              {isDe ? 'Komplette Galerie' : 'Complete Gallery'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F0F12] font-outfit">
              {isDe
                ? `Alle ${session.galleryImages.length} Aufnahmen der Serie`
                : `All ${session.galleryImages.length} Frames from the Shoot`}
            </h2>
          </div>
          <span className="text-xs font-sans text-[#666670]">
            {isDe ? 'Klicken zum Vergrößern & Durchblättern' : 'Click any photo to view & browse full-screen'}
          </span>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {session.galleryImages.map((imgUrl, idx) => (
            <div
              key={imgUrl}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid group relative bg-gray-100 overflow-hidden cursor-pointer photo-card-hover shadow-sm"
            >
              <img
                src={imgUrl}
                alt={`${isDe ? session.titleDe : session.titleEn} — ${idx + 1}`}
                loading="lazy"
                className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-end p-3 opacity-0 group-hover:opacity-100">
                <span className="bg-white/90 text-[#0F0F12] p-1.5 shadow">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX FOR ALL 129 PHOTOS */}
      {activeLightboxItem && (
        <LightboxModal
          item={activeLightboxItem}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev === null ? null : prev === 0 ? galleryAsPortfolioItems.length - 1 : prev - 1
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev === null ? null : prev === galleryAsPortfolioItems.length - 1 ? 0 : prev + 1
            )
          }
          onOpenBooking={onOpenBooking}
        />
      )}
    </div>
  );
};
