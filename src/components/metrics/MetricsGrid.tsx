import React from 'react';

import { Briefcase, AppWindow, Zap, Code2, Users, Layers } from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';

export const MetricsGrid: React.FC = () => {
  const metrics = [
    {
      value: `${RESUME_DATA.experienceYears}+ Yrs`,
      label: 'Commercial Experience',
      subtext: 'Native Android & React Native',
      icon: Briefcase,
    },
    {
      value: '9+ Apps',
      label: 'Production Mobile Apps',
      subtext: 'RTC Chat, E-Commerce, Logistics',
      icon: AppWindow,
    },
    {
      value: '< 120ms',
      label: 'Agora RTC Latency',
      subtext: 'Optimized voice & video streaming',
      icon: Zap,
    },
    {
      value: '8.53',
      label: 'Academic Distinction',
      subtext: 'MCA Anna University Honors',
      icon: Code2,
    },
    {
      value: '60 FPS',
      label: 'Smooth Native Runtime',
      subtext: 'JSI Turbo Modules & Reanimated',
      icon: Layers,
    },
    {
      value: '100%',
      label: 'Delivery Reliability',
      subtext: 'End-to-End SDLC Architecture',
      icon: Users,
    }
  ];

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white border-y border-slate-800 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-slate-700/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full relative z-10 flex overflow-hidden group pause-marquee">
        <div className="flex shrink-0 animate-marquee-css">
          {[1, 2].map((set) => (
            <div key={set} className="flex shrink-0 gap-3 sm:gap-4 pr-3 sm:pr-4">
              {metrics.map((metric, i) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={`${set}-${i}`}
                    className="w-[220px] sm:w-[260px] shrink-0 p-4 sm:p-5 rounded-2xl bg-slate-800/90 border border-slate-700/50 shadow-lg hover:border-slate-600 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group/card backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-xl bg-slate-700 border border-slate-600 text-[#94A3B8] group-hover/card:scale-110 transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <div className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight drop-shadow-xs">
                        {metric.value}
                      </div>
                      <h4 className="text-xs font-bold text-white mt-1 leading-tight">
                        {metric.label}
                      </h4>
                      <p className="text-[11px] text-[#FFDFCF]/75 font-mono mt-1 leading-tight line-clamp-2">
                        {metric.subtext}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
