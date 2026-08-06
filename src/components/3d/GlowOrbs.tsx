import React from 'react';
import { motion } from 'framer-motion';

export const GlowOrbs: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Peach/Champagne Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-[#94A3B8]/25 via-[#F1F5F9]/20 to-transparent blur-3xl opacity-70"
      />

      {/* Top Right Burgundy Subtle Glow */}
      <motion.div
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 40, -25, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#2563EB]/10 via-[#94A3B8]/15 to-transparent blur-3xl opacity-50"
      />

      {/* Bottom Center Warm Rose Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -20, 30, 0],
          scale: [0.95, 1.05, 1, 0.95],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#F1F5F9]/25 via-[#94A3B8]/15 to-transparent blur-3xl opacity-50"
      />
    </div>
  );
};
