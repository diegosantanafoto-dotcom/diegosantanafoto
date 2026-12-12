import React, { useState, useMemo } from 'react';
import { LATEST_JOURNAL_SESSION } from '../data/journalData';
import type { PortfolioItem } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LatestSessionBlogProps {
  onOpenBooking: (type?: string) => void;
}

export const LatestSessionBlog: React.FC<LatestSessionBlogProps> = ({ onOpenBooking }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const session = LATEST_JOURNAL_SESSION;
  const items = session.galleryImages;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
    <div className="relative space-y-10 sm:space-y-12 pt-1">
      {/* FULL-WIDTH BALANCED EDITORIAL INTRO IN CORMORANT GARAMOND ALIGNED ABOVE THE 4-COLUMN GRID */}
      <div className="w-full">
        <h1 className="sr-only">{isDe ? session.titleDe : session.titleEn}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-start">
          {(isDe ? session.storyDe : session.storyEn).map((paragraph, pIdx) => (
            <h2
              key={pIdx}
              className="font-cormorant font-normal text-xl sm:text-2xl lg:text-[26px] text-[#111111] leading-[1.45] tracking-normal"
            >
              {paragraph}
            </h2>
          ))}
        </div>
      </div>

      {/* 4-COLUMN BORDERLESS SHARP-CORNER MASONRY GALLERY (NO SLIDER, NO BORDERS, NO OVERLAYS) */}
      <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
        {items.map((img, idx) => (
          <div
            key={img.imageUrl}
            onClick={() => setLightboxIndex(idx)}
            className="break-inside-avoid cursor-pointer group overflow-hidden rounded-none border-0 shadow-none bg-transparent"
          >
            <img
              src={img.imageUrl}
              alt={`${isDe ? session.titleDe : session.titleEn} — ${idx + 1}`}
              loading={idx < 8 ? 'eager' : 'lazy'}
              className="w-full h-auto block rounded-none border-0 transition-opacity duration-300 group-hover:opacity-90"
            />
          </div>
        ))}
      </div>

      {/* QUIET EDITORIAL CTA BELOW PROJECT GALLERY */}
      <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-gray-500">
          {isDe ? session.dateDe : session.dateEn} · {isDe ? session.locationDe : session.locationEn}
        </span>
        <button
          onClick={() =>
            onOpenBooking(
              isDe
                ? `Kampagnen-Anfrage (${session.titleDe})`
                : `Campaign Inquiry (${session.titleEn})`
            )
          }
          className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#111111] hover:text-[#00B5DA] transition-colors cursor-pointer inline-flex items-center space-x-2"
        >
          <span>{isDe ? 'Produktion buchen' : 'Book Production'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* TRANSLUCENT WHITE FULLSCREEN LIGHTBOX (HIDES HEADER & DOCK) */}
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
    </div>
  );
};
