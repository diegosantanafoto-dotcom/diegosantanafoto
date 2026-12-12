import React, { useState, useMemo } from 'react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/portfolioData';
import { HOME_GALLERY_IDS } from '../data/homeGalleryData';
import { LightboxModal } from './LightboxModal';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HomeGalleryProps {
  onOpenBooking: (type?: string) => void;
}

export const HomeGallery: React.FC<HomeGalleryProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const getCategoryLabel = (cat: string) => {
    const map: Record<string, string> = {
      bodas: 'sub.bodas',
      lifestyle: 'sub.lifestyle',
      retratos: 'sub.retratos',
      moda: 'sub.moda',
      marcas: 'sub.marcas',
    };
    return t(map[cat] || cat);
  };

  // Map HOME_GALLERY_IDS to actual PortfolioItem objects
  const homeItems = useMemo(() => {
    const itemMap = new Map(PORTFOLIO_ITEMS.map(item => [item.id, item]));
    return HOME_GALLERY_IDS
      .map(id => itemMap.get(id))
      .filter((item): item is PortfolioItem => Boolean(item));
  }, []);

  const activeItem = activeItemIndex !== null ? homeItems[activeItemIndex] : null;

  const handlePrev = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex(activeItemIndex === 0 ? homeItems.length - 1 : activeItemIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex(activeItemIndex === homeItems.length - 1 ? 0 : activeItemIndex + 1);
    }
  };

  return (
    <section id="home-gallery" className="pt-28 sm:pt-32 pb-20 bg-white w-full relative">
      <h1 className="sr-only">
        Diego Santana Foto — Visuelle Regie, Redaktionelle Fotografie &amp; Filmproduktion in St. Gallen, Schweiz
      </h1>

      <div className="w-full max-w-[1766px] mx-auto px-6 sm:px-10 md:px-14 relative z-10">

        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4 space-y-4 sm:gap-6 sm:space-y-6">
          {homeItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveItemIndex(index)}
              className="break-inside-avoid group relative bg-white rounded-none overflow-hidden cursor-pointer border-0 shadow-none"
            >
              <div className={`w-full relative overflow-hidden rounded-none ${item.aspectRatioClass}`}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget.closest('.break-inside-avoid');
                    if (target) (target as HTMLElement).style.display = 'none';
                  }}
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90 rounded-none"
                />

                <div className="sr-only">
                  <span>{getCategoryLabel(item.category)}</span>
                  <span>{item.client}</span>
                  <span>{item.title}</span>
                  <Maximize2 />
                  <ArrowUpRight />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      <LightboxModal
        item={activeItem}
        onClose={() => setActiveItemIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onOpenBooking={onOpenBooking}
      />

    </section>
  );
};
