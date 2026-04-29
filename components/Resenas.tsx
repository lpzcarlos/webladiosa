"use client";

import { useRef, useState, useEffect } from 'react';
import { resenas } from '@/data/resenas';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Resenas() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 1.5 : clientWidth / 1.5;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={i < count ? "#EAB308" : "none"} // Gold color or none
        stroke={i < count ? "#EAB308" : "#D6CFC3"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ));
  };

  return (
    <section id="resenas" className="w-full bg-sand py-20 lg:py-28 relative overflow-hidden border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12 lg:mb-16">
        <h2 className="font-serif text-[32px] md:text-[40px] text-center text-espresso">
          Lo que dicen de nosotros
        </h2>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 group">
        
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className={`absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-espresso/80 rounded-full flex items-center justify-center transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 ${!canScrollLeft ? 'opacity-30 cursor-not-allowed md:opacity-30 md:group-hover:opacity-30' : 'hover:bg-espresso cursor-pointer'
            }`}
          aria-label="Anterior"
        >
          <ChevronLeft className="w-6 h-6 text-sand" />
        </button>

        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-espresso/80 rounded-full flex items-center justify-center transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 ${!canScrollRight ? 'opacity-30 cursor-not-allowed md:opacity-30 md:group-hover:opacity-30' : 'hover:bg-espresso cursor-pointer'
            }`}
          aria-label="Siguiente"
        >
          <ChevronRight className="w-6 h-6 text-sand" />
        </button>

        {/* Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-6 pb-4 pt-2 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {resenas.map((resena) => (
            <div
              key={resena.id}
              className="relative flex-none w-[85%] md:w-[45%] lg:w-[31%] snap-center bg-sand-light border border-border/80 rounded-[12px] p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {renderStars(resena.estrellas)}
              </div>
              <p className="font-sans text-[15px] leading-relaxed text-espresso flex-grow mb-6">
                &quot;{resena.texto}&quot;
              </p>
              <div className="mt-auto">
                <p className="font-sans text-[13px] font-medium text-taupe">
                  {resena.nombre}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
