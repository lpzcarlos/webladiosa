"use client";

import { useState } from 'react';
import { churros } from '@/data/carta-churros';
import { crepes } from '@/data/carta-crepes';
import { combos } from '@/data/carta-combos';
import { bebidas } from '@/data/carta-bebidas';

type MenuItem = {
  nombre: string;
  precio: number;
  descripcion?: string;
  popular?: boolean;
};

type MenuCategory = {
  titulo: string;
  subtitulo?: string;
  items: MenuItem[];
  nota?: string;
};

type TabData = {
  id: string;
  label: string;
  data: MenuCategory[];
};

const TABS: TabData[] = [
  { id: 'churros', label: 'Churros y Porras', data: churros as MenuCategory[] },
  { id: 'crepes', label: 'Dulce y Salado', data: crepes as MenuCategory[] },
  { id: 'combos', label: 'Combos', data: combos as MenuCategory[] },
  { id: 'bebidas', label: 'Bebidas', data: bebidas as MenuCategory[] },
];

export default function Carta() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  const activeData = TABS.find(t => t.id === activeTab)?.data || [];

  return (
    <section id="carta" className="w-full bg-sand py-20 lg:py-28 border-t border-espresso/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-[32px] md:text-[40px] text-espresso mb-3">La carta</h2>
          <p className="font-sans text-[14px] text-taupe">Consulta nuestras opciones sin gluten</p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-12 pb-2 justify-start md:justify-center">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-6 py-2 rounded-full border border-espresso font-sans text-[14px] transition-colors duration-200 ${activeTab === tab.id
                ? 'bg-espresso text-sand'
                : 'bg-transparent text-espresso hover:bg-espresso/5'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categories content */}
        <div className="space-y-16 animate-in fade-in duration-500">
          {activeData.map((category, idx) => (
            <div key={idx} className="space-y-6">

              {/* Category Header */}
              <div>
                <h3 className="font-sans text-[13px] tracking-wider uppercase text-taupe mb-2">
                  {category.titulo}
                </h3>
                {category.subtitulo && (
                  <p className="font-sans text-[13px] text-taupe/80 italic mb-4">
                    {category.subtitulo}
                  </p>
                )}
              </div>

              {/* Items List */}
              <div className="flex flex-col">
                {category.items.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="flex justify-between items-baseline py-4 border-b border-border/60 last:border-0 group"
                  >
                    <div className="pr-4 max-w-[80%]">
                      <h4 className="font-sans text-[16px] text-espresso font-medium md:group-hover:translate-x-1 transition-transform">
                        {item.nombre}
                      </h4>
                      {item.descripcion && (
                        <p className="font-sans text-[14px] text-taupe mt-1.5 leading-snug">
                          {item.descripcion}
                        </p>
                      )}
                    </div>
                    <div className="font-sans text-[16px] text-espresso tabular-nums whitespace-nowrap">
                      {item.precio.toFixed(2).replace('.', ',')}€
                    </div>
                  </div>
                ))}
              </div>

              {/* Notes */}
              {category.nota && (
                <p className="font-sans text-[13px] text-taupe italic mt-4">
                  * {category.nota}
                </p>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
