import React, { useState, useEffect, useMemo } from 'react';
import { LATEST_JOURNAL_SESSION } from '../data/journalData';
import type { PortfolioItem } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LatestSessionBlogProps {
  onOpenBooking: (type?: string) => void;
}

function useMasonryColumnCount(): number {
  const [cols, setCols] = useState<number>(() => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCols(4);
      else if (window.innerWidth >= 640) setCols(2);
      else setCols(1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return cols;
}

export const LatestSessionBlog: React.FC<LatestSessionBlogProps> = ({ onOpenBooking }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const session = LATEST_JOURNAL_SESSION;
  const items = session.galleryImages;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const colCount = useMasonryColumnCount();

  // Pack all 129 Model+Color ordered photos into shortest columns left-to-right so groups stay strictly together top-to-bottom without leaving empty white gaps
  const columns = useMemo(() => {
    const buckets: { imageUrl: string; globalIdx: number }[][] = Array.from(
      { length: colCount },
      () => []
    );
    const heights = new Array(colCount).fill(0);

    items.forEach((img, globalIdx) => {
      let shortest = 0;
      for (let c = 1; c < colCount; c++) {
        if (heights[c] < heights[shortest]) {
          shortest = c;
        }
      }
      buckets[shortest].push({ imageUrl: img.imageUrl, globalIdx });
      heights[shortest] += img.isHorizontal ? 2 / 3 : 3 / 2;
    });

    return buckets;
  }, [items, colCount]);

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
    <div className="relative space-y-10 sm:space-y-12 pt-2">
      {/* EDITORIAL TITLE (SOMMER 2026 / SUMMER 2026) IN CORMORANT + ITALIC PAIRING + FULL-WIDTH INTRO */}
      <div className="w-full space-y-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cormorant font-normal text-[#111111] leading-tight tracking-normal">
          {isDe ? 'Sommer' : 'Summer'}{' '}
          <span className="font-editorial-italic font-normal text-[#00B5DA]">2026</span>
        </h1>

        <div className="space-y-4">
          {(isDe ? session.storyDe : session.storyEn).map((paragraph, pIdx) => (
            <h2
              key={pIdx}
              className="w-full font-cormorant font-normal text-xl sm:text-2xl lg:text-[26px] text-[#111111] leading-[1.45] tracking-normal"
            >
              {paragraph}
            </h2>
          ))}
        </div>
      </div>

      {/* CONTINUOUS GAP-FREE 4-COLUMN MASONRY ORDERED SEQUENTIALLY BY MODEL & COLOR */}
      <div
        className={`grid gap-6 items-start ${
          colCount === 4 ? 'grid-cols-4' : colCount === 2 ? 'grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {columns.map((colItems, colIdx) => (
          <div key={colIdx} className="space-y-6">
            {colItems.map(({ imageUrl, globalIdx }) => (
              <div
                key={imageUrl}
                onClick={() => setLightboxIndex(globalIdx)}
                className="cursor-pointer group overflow-hidden rounded-none border-0 shadow-none bg-transparent"
              >
                <img
                  src={imageUrl}
                  alt={`${isDe ? session.titleDe : session.titleEn} — ${globalIdx + 1}`}
                  loading={globalIdx < 16 ? 'eager' : 'lazy'}
                  className="w-full h-auto block rounded-none border-0 transition-opacity duration-300 group-hover:opacity-90"
                />
              </div>
            ))}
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

      {/* TRANSLUCENT WHITE FULLSCREEN LIGHTBOX VIA PORTAL (HIDES HEADER & DOCK) */}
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
