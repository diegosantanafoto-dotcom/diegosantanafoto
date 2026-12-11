import React, { useState, useEffect, useMemo } from 'react';
import { LATEST_JOURNAL_SESSION } from '../data/journalData';
import type { PortfolioItem } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, Sparkles, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LatestSessionBlogProps {
  onOpenBooking: (type?: string) => void;
}

type GalleryFilter = 'all' | 'horizontal' | 'vertical';

export const LatestSessionBlog: React.FC<LatestSessionBlogProps> = ({ onOpenBooking }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const session = LATEST_JOURNAL_SESSION;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % session.slides.length);
    }, 5200);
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

  const horizontalCount = useMemo(
    () => session.galleryImages.filter((item) => item.isHorizontal).length,
    [session.galleryImages]
  );
  const verticalCount = session.galleryImages.length - horizontalCount;

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'horizontal') {
      return session.galleryImages.filter((item) => item.isHorizontal);
    }
    if (galleryFilter === 'vertical') {
      return session.galleryImages.filter((item) => !item.isHorizontal);
    }
    return session.galleryImages;
  }, [galleryFilter, session.galleryImages]);

  const galleryAsPortfolioItems: PortfolioItem[] = useMemo(
    () =>
      filteredGallery.map((img, idx) => ({
        id: `journal-bolsos-${idx + 1}`,
        title: isDe ? session.titleDe : session.titleEn,
        category: 'marcas',
        categoryLabel: 'NEW',
        client: 'Diego Santana Foto',
        year: '2026',
        location: isDe ? session.locationDe : session.locationEn,
        imageUrl: img.imageUrl,
        aspectRatioClass: img.isHorizontal ? 'aspect-[3/2]' : 'aspect-[2/3]',
        description: isDe ? session.storyDe[0] : session.storyEn[0],
        exif: {
          camera: 'Lumix Full Frame',
          lens: '24-70mm f/2.8 · 50mm f/1.4',
          aperture: 'f/2.2',
          shutterSpeed: '1/1000s',
          iso: 'ISO 100',
          lighting: isDe ? 'Tageslicht & Studio-Reflektor' : 'Natural Light & Reflector'
        }
      })),
    [filteredGallery, isDe, session]
  );

  const openSlideInLightbox = (imgUrl: string) => {
    setGalleryFilter('all');
    const idx = session.galleryImages.findIndex((item) => item.imageUrl === imgUrl);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const activeLightboxItem = lightboxIndex !== null ? galleryAsPortfolioItems[lightboxIndex] : null;

  return (
    <div className="relative space-y-16 sm:space-y-20">
      {/* APPLE LIQUID GLASS AMBIENT NEON-BLUE LIGHT ORBS */}
      <div className="pointer-events-none fixed inset-x-0 top-24 h-[520px] overflow-hidden -z-0 opacity-75">
        <div className="absolute -top-12 left-[8%] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,181,218,0.20),transparent_68%)] blur-3xl"></div>
        <div className="absolute top-12 right-[6%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(0,181,218,0.18),transparent_68%)] blur-3xl"></div>
      </div>

      {/* MODERN ASYMMETRIC LIQUID GLASS EDITORIAL HERO */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full apple-glass-panel text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#00B5DA]">
              <span className="w-2 h-2 rounded-full bg-[#00B5DA] shadow-[0_0_12px_#00B5DA] animate-pulse"></span>
              <span>{isDe ? session.dateDe : session.dateEn}</span>
              <span className="text-gray-300">•</span>
              <span className="text-[#666670] font-semibold">{isDe ? session.locationDe : session.locationEn}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F0F12] font-outfit tracking-tight leading-[1.06]">
              {isDe ? session.titleDe : session.titleEn}
              <span className="block font-editorial-italic font-normal text-2xl sm:text-4xl lg:text-5xl mt-2 bg-gradient-to-r from-[#0099B8] via-[#00B5DA] to-[#00B5DA] bg-clip-text text-transparent">
                {isDe ? session.subtitleDe : session.subtitleEn}
              </span>
            </h1>
          </div>

          {/* METADATA GLASS CHIPS */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="px-4 py-2 rounded-full apple-glass-panel text-xs font-sans font-semibold text-[#0F0F12] flex items-center space-x-2">
              <Camera className="w-3.5 h-3.5 text-[#00B5DA]" />
              <span>{session.galleryImages.length} {isDe ? 'Aufnahmen in HD' : 'HD Frames'}</span>
            </span>
            <span className="px-4 py-2 rounded-full apple-glass-panel text-xs font-sans font-semibold text-[#0F0F12] flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00B5DA]" />
              <span>{isDe ? '7 Fahrzeug- & Model-Sets' : '7 Vehicle & Model Sets'}</span>
            </span>
          </div>
        </div>

        {/* FLOATING APPLE LIQUID GLASS STORY CARD */}
        <div className="lg:col-span-5 apple-glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3.5 text-sm font-sans text-[#4A4A55] leading-relaxed">
            {(isDe ? session.storyDe : session.storyEn).map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-[#00B5DA]/10">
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
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0099B8] to-[#03B8DF] text-white text-[11px] font-bold uppercase tracking-widest neon-blue-glow hover:brightness-110 transition-all cursor-pointer"
            >
              {isDe ? 'Produktion buchen' : 'Book Production'}
            </button>
          </div>
        </div>
      </div>

      {/* WIDESCREEN APPLE LIQUID GLASS HORIZONTAL SLIDESHOW (2800PX RETINA FRAMES) */}
      <div className="relative z-10 space-y-5">
        <div className="relative w-full aspect-[3/2] max-h-[80vh] rounded-3xl bg-[#090D16] overflow-hidden neon-blue-glow border border-[#00B5DA]/25 group">
          <img
            src={currentSlide.imageUrl}
            alt={isDe ? currentSlide.captionDe : currentSlide.captionEn}
            onClick={() => openSlideInLightbox(currentSlide.imageUrl)}
            className="w-full h-full object-cover transition-all duration-700 cursor-zoom-in"
          />

          {/* SPECULAR GLASS RIM SHINE */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/25"></div>

          {/* TOP FLOATING LIQUID GLASS HUD */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between pointer-events-none">
            <div className="apple-glass-hud rounded-full px-4 py-2 text-white flex items-center space-x-3 pointer-events-auto">
              <span className="w-2 h-2 rounded-full bg-[#00B5DA] shadow-[0_0_10px_#00B5DA]"></span>
              <span className="text-[11px] font-sans font-extrabold uppercase tracking-widest">
                {String(slideIndex + 1).padStart(2, '0')} / {String(session.slides.length).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline text-white/40">|</span>
              <span className="hidden sm:inline text-[11px] font-sans font-semibold text-white/90 tracking-wide">
                {isDe ? currentSlide.vehicleLabelDe : currentSlide.vehicleLabelEn}
              </span>
            </div>

            <div className="flex items-center space-x-2 pointer-events-auto">
              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="p-2.5 rounded-full apple-glass-hud text-white hover:bg-[#00B5DA]/80 transition-all cursor-pointer"
                aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                title={isAutoPlaying ? 'Pause' : 'Play'}
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => openSlideInLightbox(currentSlide.imageUrl)}
                className="p-2.5 rounded-full apple-glass-hud text-white hover:bg-[#00B5DA]/80 transition-all cursor-pointer"
                aria-label="Open full view"
                title={isDe ? 'Vollbild öffnen' : 'Open full screen'}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* LIQUID GLASS SIDE NAVIGATION ARROWS */}
          <button
            onClick={handlePrevSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full apple-glass-hud text-white hover:bg-[#00B5DA] hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNextSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full apple-glass-hud text-white hover:bg-[#00B5DA] hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* BOTTOM FLOATING GLASS CAPTION BAR & NEON PROGRESS */}
          <div className="absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none">
            <div className="apple-glass-hud rounded-2xl px-5 py-3 text-white max-w-2xl">
              <p className="text-xs sm:text-sm font-sans font-medium tracking-wide text-white">
                {isDe ? currentSlide.captionDe : currentSlide.captionEn}
              </p>
            </div>

            <div className="apple-glass-hud rounded-full px-3.5 py-2 flex items-center space-x-1.5 pointer-events-auto self-start sm:self-auto">
              {session.slides.map((s, idx) => (
                <button
                  key={s.imageUrl}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setSlideIndex(idx);
                  }}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIndex
                      ? 'w-7 bg-[#00B5DA] shadow-[0_0_10px_#00B5DA]'
                      : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* GLASS THUMBNAIL STRIP */}
        <div className="grid grid-cols-7 gap-2 sm:gap-3.5 pt-1">
          {session.slides.map((slide, idx) => (
            <button
              key={slide.imageUrl}
              onClick={() => {
                setIsAutoPlaying(false);
                setSlideIndex(idx);
              }}
              className={`aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
                idx === slideIndex
                  ? 'ring-2 ring-[#00B5DA] shadow-[0_0_20px_rgba(0,181,218,0.45)] opacity-100 scale-[1.03]'
                  : 'opacity-55 hover:opacity-100 ring-1 ring-gray-200'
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

      {/* FULL 129-PHOTO GALLERY SECTION BELOW WITH LIQUID GLASS SEGMENTED FILTER */}
      <div className="relative z-10 space-y-8 pt-8 border-t border-gray-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#00B5DA]">
              {isDe ? 'Komplette Serie in HD' : 'Full High-Res Gallery'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F0F12] font-outfit tracking-tight">
              {isDe
                ? `Alle ${session.galleryImages.length} Aufnahmen entdecken`
                : `Explore All ${session.galleryImages.length} Frames`}
            </h2>
          </div>

          {/* APPLE LIQUID GLASS SEGMENTED FILTER */}
          <div className="apple-glass-panel rounded-full p-1.5 inline-flex items-center space-x-1 self-start md:self-auto">
            <button
              onClick={() => setGalleryFilter('all')}
              className={`px-4 py-2 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                galleryFilter === 'all'
                  ? 'bg-gradient-to-r from-[#0099B8] to-[#03B8DF] text-white shadow-[0_4px_16px_rgba(0,181,218,0.35)]'
                  : 'text-[#666670] hover:text-[#0F0F12]'
              }`}
            >
              {isDe ? `Alle (${session.galleryImages.length})` : `All (${session.galleryImages.length})`}
            </button>
            <button
              onClick={() => setGalleryFilter('horizontal')}
              className={`px-4 py-2 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                galleryFilter === 'horizontal'
                  ? 'bg-gradient-to-r from-[#0099B8] to-[#03B8DF] text-white shadow-[0_4px_16px_rgba(0,181,218,0.35)]'
                  : 'text-[#666670] hover:text-[#0F0F12]'
              }`}
            >
              {isDe ? `Querformat (${horizontalCount})` : `Horizontal (${horizontalCount})`}
            </button>
            <button
              onClick={() => setGalleryFilter('vertical')}
              className={`px-4 py-2 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                galleryFilter === 'vertical'
                  ? 'bg-gradient-to-r from-[#0099B8] to-[#03B8DF] text-white shadow-[0_4px_16px_rgba(0,181,218,0.35)]'
                  : 'text-[#666670] hover:text-[#0F0F12]'
              }`}
            >
              {isDe ? `Porträts (${verticalCount})` : `Vertical (${verticalCount})`}
            </button>
          </div>
        </div>

        {/* AIRY HIGH-RES EDITORIAL GALLERY GRID */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          {filteredGallery.map((img, idx) => (
            <div
              key={img.imageUrl}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid group relative rounded-2xl bg-gray-100 overflow-hidden cursor-zoom-in photo-card-hover border border-gray-100"
            >
              <img
                src={img.imageUrl}
                alt={`${isDe ? session.titleDe : session.titleEn} — ${idx + 1}`}
                loading="lazy"
                className="w-full h-auto block transform group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span className="apple-glass-hud rounded-full px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-widest text-white">
                  #{String(idx + 1).padStart(3, '0')}
                </span>
                <span className="apple-glass-hud rounded-full p-2 text-white">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL FOR ALL 129 PHOTOS */}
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
