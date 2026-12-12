import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { PortfolioItem } from '../data/portfolioData';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenBooking?: (type?: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext
}) => {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!item || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [item]);

  if (!item || typeof document === 'undefined') return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        onNext();
      } else {
        onPrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[80] bg-white/92 backdrop-blur-[2px] flex items-center justify-center cursor-default select-none touch-pan-y"
        >
          {/* MINIMAL TOP-RIGHT CLOSE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed top-6 right-6 z-[90] p-2 text-[#111111]/75 hover:text-[#111111] transition-colors cursor-pointer focus:outline-none"
            aria-label="Close"
          >
            <X className="w-6 h-6 stroke-[1.25]" />
          </button>

          {/* LEFT EDGE CHEVRON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[90] p-2 text-[#111111]/65 hover:text-[#111111] transition-colors cursor-pointer focus:outline-none"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 stroke-[1.25]" />
          </button>

          {/* RIGHT EDGE CHEVRON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[90] p-2 text-[#111111]/65 hover:text-[#111111] transition-colors cursor-pointer focus:outline-none"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 stroke-[1.25]" />
          </button>

          {/* PURE CENTERED UNCROPPED IMAGE — NO BORDERS, NO HEADER, NO CAPTIONS */}
          <div
            className="relative z-10 flex items-center justify-center w-full h-full px-12 sm:px-20 py-10"
            onClick={(e) => {
              e.stopPropagation();
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              if (clickX > rect.width / 2) {
                onNext();
              } else {
                onPrev();
              }
            }}
          >
            <motion.img
              key={item.id}
              src={item.imageUrl}
              alt={item.title}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_e, { offset }) => {
                if (offset.x < -40) {
                  onNext();
                } else if (offset.x > 40) {
                  onPrev();
                }
              }}
              className="w-auto h-auto max-w-[84vw] max-h-[88vh] object-contain rounded-none border-0 shadow-none select-none cursor-pointer"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
