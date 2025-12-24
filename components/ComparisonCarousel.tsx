
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ComparisonSlider from './ComparisonSlider';

interface ComparisonSlide {
  beforeUrl: string;
  afterUrl: string;
  title: string;
  category: string;
}

interface ComparisonCarouselProps {
  slides: ComparisonSlide[];
  autoPlayInterval?: number;
}

const ComparisonCarousel: React.FC<ComparisonCarouselProps> = ({ 
  slides, 
  autoPlayInterval = 5000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [nextSlide, autoPlayInterval, isPaused]);

  return (
    <div 
      className="relative group w-full max-w-5xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800">
        <div 
          className="flex transition-transform duration-700 ease-in-out" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <ComparisonSlider 
                beforeUrl={slide.beforeUrl} 
                afterUrl={slide.afterUrl} 
                labelBefore={`${slide.category} (Original)`}
                labelAfter={`${slide.category} (Edited)`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg border border-slate-200 dark:border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-indigo-600 hover:text-white dark:text-white"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg border border-slate-200 dark:border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-indigo-600 hover:text-white dark:text-white"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 transition-all duration-300 rounded-full ${
              currentIndex === index ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-300 dark:bg-slate-700'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Active Slide Info overlay */}
      <div className="absolute top-6 right-6 pointer-events-none z-10">
        <div className="bg-indigo-600/90 backdrop-blur-md px-4 py-2 rounded-xl text-white shadow-xl">
           <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Showcase</p>
           <p className="text-sm font-bold">{slides[currentIndex].title}</p>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCarousel;
