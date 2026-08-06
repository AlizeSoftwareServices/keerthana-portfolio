import React from 'react';
import {
  Wifi,
  Battery,
  PhoneCall,
  Users,
  ShieldCheck,
  Activity,
  Sparkles,
  Truck,
  SunMedium,
  BellRing,
  CheckCircle2,
  CalendarClock,
  TrendingUp,
  Shield,
  Receipt,
  UserCheck,
  Printer,
  BarChart3,
  MapPin,
  ShieldAlert,
  Bell,
  Wallet,
  Clock,
  FileText,
  CreditCard,
  CheckSquare,
  PlayCircle,
  Award,
  Unlock,
  Flame,
  Calendar,
  Pill,
  HelpCircle,
  Target,
  Bookmark,
  CheckCircle
} from 'lucide-react';
import type { Project } from '../../data/projectsData';

const itemIconMap: Record<string, React.FC<{ className?: string }>> = {
  PhoneCall,
  Users,
  ShieldCheck,
  Activity,
  Sparkles,
  Truck,
  SunMedium,
  BellRing,
  CheckCircle2,
  CalendarClock,
  TrendingUp,
  Shield,
  Receipt,
  UserCheck,
  Printer,
  BarChart3,
  MapPin,
  ShieldAlert,
  Bell,
  Wallet,
  Clock,
  FileText,
  CreditCard,
  CheckSquare,
  PlayCircle,
  Award,
  Unlock,
  Flame,
  Calendar,
  Pill,
  HelpCircle,
  Target,
  Bookmark,
  CheckCircle
};

interface MobileDeviceMockupProps {
  project: Project;
}

export const MobileDeviceMockup: React.FC<MobileDeviceMockupProps> = ({ project }) => {
  const { mockScreens } = project;

  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px] select-none">
      {/* Device Outer Frame */}
      <div className="relative rounded-[40px] bg-[#10121A] p-3 shadow-2xl shadow-black/90 border-4 border-slate-700/60 ring-1 ring-white/20">
        
        {/* Top Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-between px-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700/60" />
          <div className="w-2 h-2 rounded-full bg-indigo-500/80 animate-pulse" />
        </div>

        {/* Screen Glass Surface */}
        <div className="relative rounded-[32px] bg-[#090B12] overflow-hidden border border-white/5 text-slate-100 flex flex-col h-[400px]">
          
          {/* Status Bar */}
          <div className="pt-2 px-5 pb-1 flex items-center justify-between text-[10px] font-mono text-slate-400 z-20">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-slate-300" />
              <Battery className="w-3.5 h-3.5 text-slate-300" />
            </div>
          </div>

          {/* App Header Banner */}
          <div className={`mt-3 mx-3 p-3 rounded-2xl bg-gradient-to-r ${mockScreens.accent} text-white shadow-lg shadow-black/40`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono tracking-wider opacity-80">
                {project.categoryLabel}
              </span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-white/20">
                LIVE DEMO
              </span>
            </div>
            <h5 className="font-bold text-xs mt-0.5 leading-tight">{mockScreens.title}</h5>
            <p className="text-[10px] opacity-90 mt-0.5">{mockScreens.subtitle}</p>
          </div>

          {/* Simulated App Screen Feed */}
          <div className="flex-1 p-3 space-y-2 overflow-hidden flex flex-col justify-start">
            {mockScreens.items.map((item, idx) => {
              const Icon = itemIconMap[item.icon] || Sparkles;
              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-surface-card/90 border border-white/10 flex items-center justify-between gap-2 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-indigo-400 shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-white truncate leading-tight">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate leading-tight">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {item.status && (
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
                      {item.status}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Navigation Indicator Bar */}
          <div className="pb-2 pt-1 flex justify-center">
            <div className="w-24 h-1 rounded-full bg-slate-600/80" />
          </div>

        </div>

      </div>
    </div>
  );
};
