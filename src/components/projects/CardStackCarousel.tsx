import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Wifi } from 'lucide-react';
import { soundManager } from '../../utils/audio';

export interface AppScreen {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl?: string;
  accentColor: string;
  simulatedUI?: {
    headerTitle: string;
    items: { title: string; subtitle: string; icon?: string }[];
    actionText: string;
  };
}

interface CardStackCarouselProps {
  screens: AppScreen[];
  onScreenClick?: (screen: AppScreen) => void;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export const CardStackCarousel: React.FC<CardStackCarouselProps> = ({
  screens,
  onScreenClick,
  activeIndex,
  setActiveIndex
}) => {
  const nextSlide = () => {
    soundManager.playClick();
    setActiveIndex((activeIndex + 1) % screens.length);
  };

  const prevSlide = () => {
    soundManager.playClick();
    setActiveIndex((activeIndex - 1 + screens.length) % screens.length);
  };

  // Auto-slide every 1.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((activeIndex + 1) % screens.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [activeIndex, screens.length, setActiveIndex]);

  return (
    <div className="relative w-full max-w-sm sm:max-w-md mx-auto h-[580px] sm:h-[680px] flex items-center justify-center perspective-1000 select-none">
      {/* 3D Stack Container */}
      <div className="relative w-[250px] sm:w-[290px] h-[520px] sm:h-[600px]">
        <AnimatePresence initial={false}>
          {screens.map((screen, index) => {
            // Calculate relative offset from active index
            const offset = (index - activeIndex + screens.length) % screens.length;
            
            // Only render top 4 cards for optimal DOM performance
            if (offset > 3) return null;

            const isCurrent = offset === 0;
            const zIndex = 30 - offset * 5;
            const yOffset = offset * 18;
            const xOffset = offset * 14;
            const scale = 1 - offset * 0.07;
            const rotateZ = offset * 3;
            const opacity = 1 - offset * 0.22;

            return (
              <motion.div
                key={screen.id}
                layout
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{
                  scale,
                  opacity,
                  x: xOffset,
                  y: yOffset,
                  rotateZ: `${rotateZ}deg`,
                  zIndex
                }}
                exit={{
                  scale: 0.7,
                  opacity: 0,
                  x: -200,
                  rotateZ: '-20deg',
                  transition: { duration: 0.35 }
                }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 24
                }}
                whileHover={isCurrent ? { scale: 1.02, y: yOffset - 6 } : undefined}
                onClick={() => {
                  if (isCurrent && onScreenClick) {
                    soundManager.playClick();
                    onScreenClick(screen);
                  } else {
                    soundManager.playClick();
                    setActiveIndex(index);
                  }
                }}
                className={`absolute inset-0 rounded-[36px] p-4 bg-white border border-[#94A3B8]/70 shadow-2xl cursor-pointer overflow-hidden flex flex-col justify-between transition-shadow duration-300 ${
                  isCurrent ? 'ring-2 ring-[#2563EB]/25 shadow-[#2563EB]/10' : 'brightness-95'
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Simulated Phone Top Speaker & Camera Notch */}
                <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-[#94A3B8]/40 text-[11px] font-mono text-slate-500">
                  <div className="flex items-center gap-1 font-bold">
                    <span>9:41</span>
                  </div>
                  <div className="w-20 h-4 rounded-full bg-slate-900 mx-auto" />
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-slate-700" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                </div>

                {/* Device Screen Body */}
                <div className={`flex-1 rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFC] ${screen.imageUrl ? 'p-0' : 'p-4'} flex flex-col justify-between my-1 border border-[#94A3B8]/40 overflow-hidden relative`}>
                  
                  {screen.imageUrl ? (
                    <img
                      src={screen.imageUrl}
                      alt={screen.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    /* High-Fidelity App UI Mockup */
                    <div className="h-full flex flex-col justify-between">
                      <div>
                        {/* App Header */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#2563EB] border border-[#94A3B8]">
                            {screen.badge}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>

                        <h4 className="text-base font-display font-black text-[#0F172A] leading-tight mb-1">
                          {screen.simulatedUI?.headerTitle || screen.title}
                        </h4>
                        <p className="text-xs text-slate-600 mb-3">
                          {screen.subtitle}
                        </p>

                        {/* List items simulation */}
                        <div className="space-y-2">
                          {screen.simulatedUI?.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-white border border-[#94A3B8]/60 shadow-xs flex items-center justify-between"
                            >
                              <div className="min-w-0 pr-2">
                                <p className="text-xs font-bold text-[#0F172A] truncate">{item.title}</p>
                                <p className="text-[10px] text-slate-500 truncate">{item.subtitle}</p>
                              </div>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mock Action Button */}
                      <div className="pt-3">
                        <div className="w-full py-2.5 rounded-xl text-center text-xs font-bold text-white shadow-sm flex items-center justify-center gap-1.5"
                          style={{ background: screen.accentColor }}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{screen.simulatedUI?.actionText || 'Inspect Blueprint'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Simulated Home Bar */}
                <div className="w-28 h-1 bg-[#94A3B8] rounded-full mx-auto mt-1" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls Floating Buttons */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <button
          onClick={prevSlide}
          className="p-2.5 rounded-2xl bg-white border border-[#94A3B8] shadow-md text-[#2563EB] hover:bg-[#F1F5F9] transition-all cursor-pointer"
          title="Previous Screen"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#94A3B8] shadow-xs">
          {screens.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                soundManager.playClick();
                setActiveIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-6 bg-[#2563EB]' : 'w-2 bg-[#94A3B8] hover:bg-[#64748B]'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="p-2.5 rounded-2xl bg-white border border-[#94A3B8] shadow-md text-[#2563EB] hover:bg-[#F1F5F9] transition-all cursor-pointer"
          title="Next Screen"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
