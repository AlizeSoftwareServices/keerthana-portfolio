import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Award,
  Sparkles,
  Smartphone,
  Video,
  Server,
  Database,
  CheckCircle2,
  MapPin,
  Flame
} from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

export const HeroAvatarCard: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    soundManager.playHover();
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative w-full max-w-md mx-auto perspective-1000 select-none"
    >
      {/* Background Soft Glow in Peach/Burgundy */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#2563EB]/20 via-[#94A3B8]/30 to-[#3B82F6]/20 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition duration-500" />

      {/* Main Card Surface */}
      <div className="relative bg-white border border-[#94A3B8]/90 rounded-3xl p-6 sm:p-7 shadow-card hover:shadow-card-hover transition-all duration-300">
        
        {/* Top Status Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#2563EB]/10">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <span>Available for Hire</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-[#2563EB] bg-[#F1F5F9] border border-[#94A3B8] px-2.5 py-1 rounded-full font-bold">
            <Award className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>5+ Yrs Exp</span>
          </div>
        </div>

        {/* Avatar Graphic & Identity */}
        <div className="flex flex-col items-center text-center my-6">
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-[#2563EB] via-[#3B82F6] to-[#94A3B8] p-1 shadow-md shadow-[#2563EB]/20">
              <div className="w-full h-full bg-gradient-to-b from-[#0F172A] to-[#020617] rounded-[22px] flex flex-col items-center justify-center text-white relative overflow-hidden">
                <span className="font-display font-black text-2xl sm:text-3xl tracking-tight bg-gradient-to-r from-white via-[#FFDFCF] to-[#94A3B8] bg-clip-text text-transparent">
                  KK
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase text-[#94A3B8] font-bold mt-0.5">
                  Architect
                </span>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-[#2563EB] text-[#94A3B8] shadow-md border-2 border-white">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] mt-4 flex items-center justify-center gap-2">
            <span>{RESUME_DATA.name}</span>
            <CheckCircle2 className="w-5 h-5 text-[#2563EB] inline shrink-0" />
          </h3>

          <p className="text-xs sm:text-sm font-bold text-[#2563EB] mt-0.5">
            {RESUME_DATA.title}
          </p>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>{RESUME_DATA.location}</span>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-2 gap-2.5 my-4">
          <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/70 hover:bg-[#F1F5F9] hover:border-[#2563EB]/40 transition-colors">
            <div className="flex items-center gap-2 text-[#2563EB] mb-1">
              <Smartphone className="w-4 h-4" />
              <span className="text-xs font-bold text-[#0F172A]">Mobile Core</span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono">React Native • Kotlin</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/70 hover:bg-[#F1F5F9] hover:border-[#2563EB]/40 transition-colors">
            <div className="flex items-center gap-2 text-[#1D4ED8] mb-1">
              <Video className="w-4 h-4" />
              <span className="text-xs font-bold text-[#0F172A]">Real-Time RTC</span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono">Agora Audio/Video</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/70 hover:bg-[#F1F5F9] hover:border-[#2563EB]/40 transition-colors">
            <div className="flex items-center gap-2 text-[#3B82F6] mb-1">
              <Server className="w-4 h-4" />
              <span className="text-xs font-bold text-[#0F172A]">Backend APIs</span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono">Node.js • Express</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/70 hover:bg-[#F1F5F9] hover:border-[#2563EB]/40 transition-colors">
            <div className="flex items-center gap-2 text-[#B05937] mb-1">
              <Database className="w-4 h-4" />
              <span className="text-xs font-bold text-[#0F172A]">Databases</span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono">MongoDB • Firebase</p>
          </div>
        </div>

        {/* Live Shipped Apps Metric Footer */}
        <div className="pt-3.5 border-t border-[#2563EB]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#F1F5F9] text-[#2563EB]">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F172A]">Production Shipped</p>
              <p className="text-[11px] text-[#2563EB] font-mono font-medium">9+ Commercial Mobile Apps</p>
            </div>
          </div>

          <div className="text-right">
            <span className="inline-block px-2.5 py-1 rounded-md bg-[#2563EB] text-[#94A3B8] text-xs font-bold font-mono shadow-xs">
              60 FPS
            </span>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
