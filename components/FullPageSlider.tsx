'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface Section {
  id: string;
  content: React.ReactNode;
}

interface FullPageSliderProps {
  sections: Section[];
}

export default function FullPageSlider({ sections }: FullPageSliderProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  // Prevent body scroll on slider pages
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleWheel = (e: WheelEvent) => {
    if (isAnimating) return;

    if (e.deltaY > 50 && currentSection < sections.length - 1) {
      setIsAnimating(true);
      setCurrentSection(prev => prev + 1);
      setTimeout(() => setIsAnimating(false), 800);
    } else if (e.deltaY < -50 && currentSection > 0) {
      setIsAnimating(true);
      setCurrentSection(prev => prev - 1);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (isAnimating) return;
    
    const diff = touchStartY.current - touchEndY.current;
    
    if (diff > 50 && currentSection < sections.length - 1) {
      setIsAnimating(true);
      setCurrentSection(prev => prev + 1);
      setTimeout(() => setIsAnimating(false), 800);
    } else if (diff < -50 && currentSection > 0) {
      setIsAnimating(true);
      setCurrentSection(prev => prev - 1);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (isAnimating) return;

    if ((e.key === 'ArrowDown' || e.key === 'PageDown') && currentSection < sections.length - 1) {
      setIsAnimating(true);
      setCurrentSection(prev => prev + 1);
      setTimeout(() => setIsAnimating(false), 800);
    } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && currentSection > 0) {
      setIsAnimating(true);
      setCurrentSection(prev => prev - 1);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSection, isAnimating]);

  const goToSection = (index: number) => {
    if (isAnimating || index === currentSection) return;
    setIsAnimating(true);
    setCurrentSection(index);
    setTimeout(() => setIsAnimating(false), 800);
  };

  // Safety check for sections
  if (!sections || sections.length === 0) {
    return <div className="w-full h-screen flex items-center justify-center">Loading...</div>;
  }

  // Ensure currentSection is within bounds
  const validSection = Math.max(0, Math.min(currentSection, sections.length - 1));
  const currentSectionData = sections[validSection];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={validSection}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          {currentSectionData?.content}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => goToSection(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === validSection
                ? 'bg-blue-600 scale-125 glow-effect'
                : 'bg-gray-400 hover:bg-blue-400'
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>

        {/* Scroll Indicator - Bottom Left Corner */}
        {validSection < sections.length - 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 left-8 z-40"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-gray-600"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        )}
    </div>
  );
}

