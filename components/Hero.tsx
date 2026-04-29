"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToMenu = () => {
    document.getElementById('carta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center bg-sand overflow-hidden pt-28 pb-20">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Column */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] mb-8"
            >
              <Image 
                src="/images/hero.png" 
                alt="Sesimbra Hero Izquierda" 
                fill 
                priority 
                className="object-contain md:object-left-bottom" 
              />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="font-sans text-[15px] md:text-[18px] tracking-[0.2em] text-espresso uppercase mb-8 font-medium"
            >
              Desayunos · Meriendas
            </motion.h1>

            <motion.button
              onClick={scrollToMenu}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="inline-block border border-espresso text-espresso px-8 py-3 rounded-full font-sans transition-colors duration-200 hover:bg-espresso hover:text-sand"
              aria-label="Ver la carta principal"
            >
              Ver la carta
            </motion.button>

          </div>

          {/* Right Column */}
          <div className="w-full md:w-1/2 flex justify-center items-center z-10 mt-8 md:mt-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative w-full aspect-square md:aspect-[3/4] lg:aspect-square"
            >
              <Image 
                src="/images/hero2.png" 
                alt="Sesimbra Hero Derecha" 
                fill 
                priority 
                className="object-contain md:object-right-bottom" 
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
