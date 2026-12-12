import React, { useState, useEffect, useMemo } from 'react';
import { LATEST_JOURNAL_SESSION } from '../data/journalData';
import type { PortfolioItem } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, Sparkles, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LatestSessionBlogProps {
  onOpenBooking: (type?: string) => void;
}

export const LatestSessionBlog: React.FC<LatestSessionBlogProps> = ({ onOpenBooking }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const session = LATEST_JOURNAL_SESSION;
  const items = session.galleryImages;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, items.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) return;
      if (e.key === 'ArrowLeft') {
        setIsAutoPlaying(false);
        setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setIsAutoPlaying(false);
        setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length, lightboxIndex]);

  const currentItem = items[activeIndex];

  const handlePrevSlide = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const galleryAsPortfolioItems: PortfolioItem[] = useMemo(
    () =>
      items.map((img, idx) => ({
        id: `journal-bolsos-${idx + 1}`,
        title: isDe ? session.titleDe : session.titleEn,
        category: 'marcas',
        categoryLabel: 'NEW',
        client: 'Diego Santana Foto',
        year: '2026',
        location: isDe ? session.locationDe : session.locationEn,
        imageUrl: img.imageUrl,
        aspectRatioClass: img.isHorizontal ? 'aspect-[3/2]' : 'aspect-[2/3]',
        description:
          (isDe ? img.captionDe : img.captionEn) || (isDe ? session.storyDe[0] : session.storyEn[0]),
        exif: {
          camera: 'Lumix Full Frame',
          lens: '24-70mm f/2.8 · 50mm f/1.4',
          aperture: 'f/2.2',
          shutterSpeed: '1/1000s',
          iso: 'ISO 100',
          lighting: isDe ? 'Tageslicht & Studio-Reflektor' : 'Natural Light & Reflector',
        },
      })),
    [items, isDe, session]
  );

  const activeLightboxItem = lightboxIndex !== null ? galleryAsPortfolioItems[lightboxIndex] : null;

  return (
    <div className="relative space-y-12 sm:space-y-16">
      {/* HERO SLIDE FIRST AT TOP — PURE FULL UNCROPPED PHOTOGRAPH (NO FRAME, NO GLOW, NO OVERLAID TEXT) */}
      <div className="relative z-10 space-y-5">
        <div className="relative w-full flex items-center justify-center group bg-transparent border-0 shadow-none">
          <img
            src={currentItem.imageUrl}
            alt={
              (isDe ? currentItem.captionDe : currentItem.captionEn) ||
              `${isDe ? session.titleDe : session.titleEn} — ${activeIndex + 1}`
            }
            loading="eager"
            decoding="sync"
            onClick={() => setLightboxIndex(activeIndex)}
            className="w-auto h-auto max-w-full max-h-[80vh] mx-auto block rounded-none object-contain cursor-zoom-in select-none transition-opacity duration-300"
          />

          {/* MINIMAL HOVER-ONLY ICON CONTROLS (ZERO TEXT ON PHOTO) */}
          <div className="absolute top-3 right-3 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="p-2.5 bg-black/55 hover:bg-[#00B5DA] text-white transition-colors cursor-pointer rounded-none"
              aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
              title={isAutoPlaying ? 'Pause' : 'Play'}
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setLightboxIndex(activeIndex)}
              className="p-2.5 bg-black/55 hover:bg-[#00B5DA] text-white transition-colors cursor-pointer rounded-none"
              aria-label="Open full view"
              title={isDe ? 'Vollbild öffnen' : 'Open full screen'}
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handlePrevSlide}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-3 bg-black/45 hover:bg-[#00B5DA] text-white transition-colors cursor-pointer rounded-none opacity-75 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNextSlide}
            aria-label="Next slide"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-3 bg-black/45 hover:bg-[#00B5DA] text-white transition-colors cursor-pointer rounded-none opacity-75 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* SLIDE COUNTER BAR BELOW THE PHOTO */}
        <div className="flex items-center justify-between pt-2 border-b border-gray-100 pb-2 text-[11px] font-sans font-bold uppercase tracking-widest text-gray-500">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className="text-gray-400">
            {isDe ? 'Klicke ein kleines Bild für die Vollansicht' : 'Select any small frame to view full size'}
          </span>
        </div>

        {/* ALL SESSION PHOTOS AS SMALL COMPACT UNCROPPED SQUARE-CORNER THUMBNAILS (BEST FIRST, NO BOTTOM MASONRY GALLERY) */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {items.map((item, idx) => (
            <button
              key={item.imageUrl}
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveIndex(idx);
              }}
              aria-label={`Frame ${idx + 1}`}
              className={`p-0 border-0 bg-transparent rounded-none overflow-hidden transition-all duration-200 cursor-pointer shrink-0 ${
                idx === activeIndex
                  ? 'ring-2 ring-[#00B5DA] opacity-100'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={`${isDe ? session.titleDe : session.titleEn} — ${idx + 1}`}
                loading="lazy"
                className="h-14 sm:h-16 w-auto block rounded-none object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* EDITORIAL TITLE, METADATA & TEXTS CLEANLY BELOW (ZERO GALLERY BELOW THIS BLOCK) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-6 border-t border-gray-200">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-none apple-glass-panel border border-gray-200 text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#00B5DA]">
              <span className="w-2 h-2 bg-[#00B5DA] rounded-none"></span>
              <span>{isDe ? session.dateDe : session.dateEn}</span>
              <span className="text-gray-300">•</span>
              <span className="text-[#666670] font-semibold">{isDe ? session.locationDe : session.locationEn}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F0F12] font-outfit tracking-tight leading-[1.06]">
              {isDe ? session.titleDe : session.titleEn}
              <span className="block font-editorial-italic font-normal text-2xl sm:text-4xl lg:text-5xl mt-2 text-[#00B5DA]">
                {isDe ? session.subtitleDe : session.subtitleEn}
              </span>
            </h1>

            {(currentItem.captionDe || currentItem.captionEn) && (
              <p className="text-xs sm:text-sm font-sans text-[#555560] pt-1">
                {isDe ? currentItem.captionDe : currentItem.captionEn}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="px-4 py-2 rounded-none apple-glass-panel border border-gray-200 text-xs font-sans font-semibold text-[#0F0F12] flex items-center space-x-2">
              <Camera className="w-3.5 h-3.5 text-[#00B5DA]" />
              <span>{items.length} {isDe ? 'Aufnahmen' : 'Frames'}</span>
            </span>
            <span className="px-4 py-2 rounded-none apple-glass-panel border border-gray-200 text-xs font-sans font-semibold text-[#0F0F12] flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00B5DA]" />
              <span>{isDe ? '7 Fahrzeug- & Model-Sets' : '7 Vehicle & Model Sets'}</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 apple-glass-panel border border-gray-200 rounded-none p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3.5 text-sm font-sans text-[#4A4A55] leading-relaxed">
            {(isDe ? session.storyDe : session.storyEn).map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-gray-200">
            <span className="text-[11px] font-sans uppercase tracking-widest font-bold text-[#00B5DA]">
              {isDe ? 'Kampagnen-Journal' : 'Campaign Journal'}
            </span>
            <button
              onClick={() =>
                onOpenBooking(
                  isDe
                    ? `Kampagnen-Anfrage (${session.titleDe})`
                    : `Campaign Inquiry (${session.titleEn})`
                )
              }
              className="px-5 py-2.5 rounded-none bg-[#0F0F12] hover:bg-[#00B5DA] text-white text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
            >
              {isDe ? 'Produktion buchen' : 'Book Production'}
            </button>
          </div>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX WHEN CLICKING HERO PHOTO */}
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
