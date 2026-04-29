"use client";

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { src: '/images/galeria/galeria1.png', alt: 'Brioche, huevo, bacon y aguacate' },
  { src: '/images/galeria/galeria2.png', alt: 'Bagel, queso crema, salmon ahumado, rucula' },
  { src: '/images/galeria/galeria3.png', alt: 'Hogaza, huevo y aguacate' },
  { src: '/images/galeria/galeria4.png', alt: 'Tortitas, salsa lotus' },
  { src: '/images/galeria/galeria5.png', alt: 'Tarta de zanahoria' },
  { src: '/images/galeria/galeria6.png', alt: 'Tarta de queso' },
];

export default function Galeria() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      // allowing 1px decimal point variance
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
      // Scroll exactly one item plus gap or roughly half the screen
      const scrollAmount = direction === 'left' ? -clientWidth / 1.5 : clientWidth / 1.5;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="galeria" className="w-full bg-sand py-20 lg:py-28 relative overflow-hidden border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <h2 className="font-serif text-[32px] md:text-[40px] text-center text-espresso">
          Así se come en Sesimbra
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
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3 md:gap-4 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative flex-none w-[85%] md:w-[45%] lg:w-[31%] aspect-[4/3] snap-center rounded-[8px] overflow-hidden group/item cursor-grab active:cursor-grabbing"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1024px) 45vw, 31vw"
                className="object-cover transition-transform duration-500 md:group-hover/item:scale-105"
              />
            </div>
          ))}
          {/* Duplicate images logic if we had more, right now just 3 placeholders */}
        </div>

      </div>

      {/* Global CSS fix for hide-scrollbar in nextjs app router */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
