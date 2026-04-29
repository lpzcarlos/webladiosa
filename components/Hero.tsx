"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Flower } from 'lucide-react';

export default function Hero() {
  const scrollToMenu = () => {
    document.getElementById('carta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center bg-sand overflow-hidden pt-28 pb-20">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Left Column - Text */}
          <div className="w-full lg:w-[60%] flex flex-col items-center lg:items-start text-center lg:text-left z-10 pt-10 lg:pt-0">
            <motion.h1
              className="font-serif text-[42px] sm:text-[60px] md:text-[80px] lg:text-[96px] leading-[1.1] text-[#1A1A1A] font-bold mb-6 tracking-tight break-keep"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              El mejor chocolate<br />
              con churros<br />
              de Coslada
            </motion.h1>

            <motion.p
              className="font-sans text-[11px] md:text-[14px] tracking-[0.25em] md:tracking-[0.3em] text-[#1A1A1A] uppercase mb-10 md:mb-12 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              CHURROS · CHOCOLATE · DESAYUNOS · MERIENDAS
            </motion.p>

            <motion.button
              onClick={scrollToMenu}
              className="inline-block border-2 border-[#1A1A1A] text-[#1A1A1A] px-10 py-4 rounded-full font-sans text-[16px] font-medium transition-all duration-300 hover:bg-[#1A1A1A] hover:text-sand"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              aria-label="Ver la carta principal"
            >
              Ver la carta
            </motion.button>
          </div>

          {/* Right Column - Visual Composition */}
          <div className="w-full lg:w-[40%] flex justify-center items-center relative mt-16 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative w-full sm:w-[85%] max-w-[500px] aspect-[3/4] rounded-[32px] overflow-hidden shadow-[0_20px_40px_-15px_rgba(26,26,26,0.2)]"
            >
              <video
                src="/videos/churro-chocolate.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                poster="/images/quienes_somos.png"
              />
            </motion.div>

            {/* Floating Illustrations */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -right-2 md:-top-16 md:-right-8 z-20 drop-shadow-sm text-[#1A1A1A]"
            >
              <Flower className="w-16 h-16 md:w-24 md:h-24" strokeWidth={1.2} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -left-4 md:-bottom-12 md:-left-10 z-20 drop-shadow-sm text-[#1A1A1A]"
            >
              <Flower className="w-14 h-14 md:w-20 md:h-20" strokeWidth={1.2} />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
