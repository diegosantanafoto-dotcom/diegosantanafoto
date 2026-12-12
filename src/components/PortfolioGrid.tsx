import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';
import { LatestSessionBlog } from './LatestSessionBlog';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PortfolioGridProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenBooking: (type?: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenBooking
}) => {
  const { t } = useLanguage();
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const categories = [
    { id: 'todos', labelKey: 'sub.todos' },
    { id: 'bodas', labelKey: 'sub.bodas' },
    { id: 'lifestyle', labelKey: 'sub.lifestyle' },
    { id: 'retratos', labelKey: 'sub.retratos' },
    { id: 'moda', labelKey: 'sub.moda' },
    { id: 'marcas', labelKey: 'sub.marcas' },
    { id: 'latest', labelKey: 'sub.latest' },
  ];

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

  const filteredItems = selectedCategory === 'todos'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === selectedCategory);

  const activeItem = activeItemIndex !== null ? filteredItems[activeItemIndex] : null;

  const handlePrev = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex(activeItemIndex === 0 ? filteredItems.length - 1 : activeItemIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex(activeItemIndex === filteredItems.length - 1 ? 0 : activeItemIndex + 1);
    }
  };

  return (
    <section id="portfolio" className="pt-48 sm:pt-56 pb-20 bg-white w-full relative">
      <div className="w-full max-w-[1766px] mx-auto px-6 sm:px-10 md:px-14 relative z-10">
        
        {/* CLEAN TEXT-ONLY CATEGORY FILTERS */}
        <div className="flex items-center space-x-8 overflow-x-auto pb-3 mb-8 border-b border-gray-100 font-sans text-xs font-medium tracking-[0.2em] text-[#555560]">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`py-1 transition-all duration-200 uppercase whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-[#111111] font-semibold border-b-2 border-[#00B5DA] pb-1'
                    : 'hover:text-[#111111]'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            );
          })}
        </div>

        {/* PROJECT PAGE (NEW) OR MASONRY PORTFOLIO */}
        {selectedCategory === 'latest' ? (
          <LatestSessionBlog onOpenBooking={onOpenBooking} />
        ) : (
        <>
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4 space-y-4 sm:gap-6 sm:space-y-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveItemIndex(index)}
              className="break-inside-avoid group relative bg-white rounded-none overflow-hidden cursor-pointer border-0 shadow-none"
            >
              {/* IMAGE CONTAINER WITH NATURAL ASPECT RATIO */}
              <div className={`w-full relative overflow-hidden ${item.aspectRatioClass}`}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget.closest('.break-inside-avoid');
                    if (target) (target as HTMLElement).style.display = 'none';
                  }}
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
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

        {/* NO RESULTS FALLBACK */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 border-0 rounded-none bg-gray-50">
            <p className="text-gray-500 font-sans text-xs">{t('portfolio.empty')}</p>
          </div>
        )}
        </>
        )}

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL WITH EXIF */}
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
