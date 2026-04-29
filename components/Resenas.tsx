"use client";

import { resenas } from '@/data/resenas';

export default function Resenas() {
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
    <section id="resenas" className="w-full bg-sand py-20 lg:py-28 border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="font-serif text-[32px] md:text-[40px] text-center text-espresso mb-12 lg:mb-16">
          Lo que dicen de nosotros
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {resenas.map((resena) => (
            <div 
              key={resena.id}
              className="bg-sand-light border border-border/80 rounded-[12px] p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {renderStars(resena.estrellas)}
              </div>
              <p className="font-sans text-[15px] leading-relaxed text-espresso flex-grow mb-6">
                "{resena.texto}"
              </p>
              <div className="mt-auto">
                <p className="font-sans text-[13px] font-medium text-taupe">
                  {resena.nombre}
                </p>
                <p className="font-sans text-[11px] text-taupe/60 uppercase tracking-wider mt-1">
                  En {resena.fuente}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
