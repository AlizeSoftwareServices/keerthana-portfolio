import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface IntroPreloaderProps {
  onComplete: () => void;
}

export const IntroPreloader: React.FC<IntroPreloaderProps> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  // Full name characters for progressive letter-by-letter reveal
  const nameLetters = Array.from('Keerthana');

  useEffect(() => {
    // Play subtle soft open sound
    try {
      soundManager.playOpenModal();
    } catch {
      // Audio context fallback
    }

    // Show for exactly 2 seconds then smoothly transition into portfolio
    const timer = setTimeout(() => {
      setIsExiting(true);
      try {
        soundManager.playSuccess();
      } catch {
        // Fallback
      }
      setTimeout(onComplete, 550);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  // Framer motion variants for staggered letter-by-letter appearance
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const letterVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(8px)',
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 0.45,
        ease: 'easeOut',
      },
    },
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(16px)',
            transition: { duration: 0.55, ease: 'easeInOut' }
          }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#020617] text-white select-none overflow-hidden"
        >
          {/* Subtle Ambient Radial Glow Behind Name (Burgundy & Peach) */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.45 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-[#2563EB] via-[#3B82F6] to-[#94A3B8] rounded-full blur-[100px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center text-center px-6">
            
            {/* Top Monogram / Mini Sparkle Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="mb-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0F172A] border border-[#2563EB]/80 text-[#94A3B8] text-xs font-mono font-bold shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span>Portfolio</span>
            </motion.div>

            {/* Progressive Letter-by-Letter "Keerthana" Text Animation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center justify-center space-x-1 sm:space-x-2"
            >
              {nameLetters.map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight bg-gradient-to-b from-white via-[#FFDFCF] to-[#94A3B8] bg-clip-text text-transparent drop-shadow-md inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            {/* Subtitle & Role Indicator Fade-In */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-4 flex flex-col items-center space-y-2"
            >
              <p className="text-xs sm:text-sm font-mono text-[#94A3B8]/90 tracking-widest uppercase font-semibold text-center leading-relaxed px-4">
                Full Stack Mobile Application Developer
              </p>

              {/* Luminous Animated Line in Skin Tone Peach */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ delay: 1.0, duration: 0.6, ease: 'easeOut' }}
                className="h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#94A3B8] to-transparent"
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
