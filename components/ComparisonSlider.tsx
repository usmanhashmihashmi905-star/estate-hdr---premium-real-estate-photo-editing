
import React, { useState, useRef, useEffect } from 'react';

interface ComparisonSliderProps {
  beforeUrl: string;
  afterUrl: string;
  labelBefore?: string;
  labelAfter?: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ 
  beforeUrl, 
  afterUrl, 
  labelBefore = "Before", 
  labelAfter = "After" 
}) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let x = 0;
    
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
    }
    
    const percentage = (x / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div 
      ref={containerRef}
      className="slider-container relative rounded-xl aspect-[16/10] bg-slate-100 shadow-2xl overflow-hidden cursor-ew-resize border border-slate-200"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={afterUrl} alt="After" className="after-image absolute inset-0 w-full h-full" />
      
      <div 
        className="absolute inset-0 overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={beforeUrl} alt="Before" className="before-image absolute inset-0 w-full h-full" />
      </div>

      <div className="handle" style={{ left: `${position}%` }} />
      
      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md uppercase tracking-wider font-semibold pointer-events-none">
        {labelBefore}
      </div>
      <div className="absolute bottom-4 right-4 bg-indigo-600/80 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md uppercase tracking-wider font-semibold pointer-events-none">
        {labelAfter}
      </div>
    </div>
  );
};

export default ComparisonSlider;
