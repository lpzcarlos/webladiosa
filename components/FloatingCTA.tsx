"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls past 100vh (approximated as 800px or window height)
      const shouldShow = window.scrollY > window.innerHeight * 0.8;
      
      // Hide if user is actually in the 'carta' section to avoid redundancy
      const cartaSection = document.getElementById('carta');
      let isInCarta = false;
      if (cartaSection) {
        const rect = cartaSection.getBoundingClientRect();
        isInCarta = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
      }

      setIsVisible(shouldShow && !isInCarta);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    document.getElementById('carta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToMenu}
          className="fixed bottom-6 right-6 z-40 bg-espresso text-sand px-6 py-3 rounded-full font-sans text-[14px] shadow-lg hover:bg-espresso-hover hover:scale-105 active:scale-95 transition-all"
        >
          Ver carta
        </motion.button>
      )}
    </AnimatePresence>
  );
}
