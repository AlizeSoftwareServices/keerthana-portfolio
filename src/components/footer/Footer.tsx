import React from 'react';
import {
  ArrowUp
} from 'lucide-react';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900 border-t border-slate-800 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#2563EB] via-[#3B82F6] to-[#94A3B8] p-[1px] shadow-sm">
                <div className="w-full h-full bg-slate-900 rounded-[11px] flex items-center justify-center font-display font-black text-white text-xl">
                  K
                </div>
              </div>
              <div>
                <p className="text-lg font-display font-black text-white leading-tight">
                  {RESUME_DATA.name}
                </p>
                <p className="text-sm text-slate-400 font-mono font-bold">
                  {RESUME_DATA.title}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Architecting high-performance, scalable mobile & web ecosystems. Focused on clean code, predictable delivery, and exceptional user experiences.
            </p>
            <div className="flex items-center gap-4">
              <a href={RESUME_DATA.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-[#2563EB] transition-all">
                <span className="font-bold text-xs uppercase tracking-wider">LinkedIn</span>
              </a>
              <a href={`mailto:${RESUME_DATA.email}`} className="p-2.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-[#2563EB] transition-all">
                <span className="font-bold text-xs uppercase tracking-wider">Email</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Portfolio</h4>
            <div className="flex flex-col gap-3 text-sm font-semibold text-slate-400">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#experience" className="hover:text-white transition-colors">Timeline</a>
            </div>
          </div>

          {/* Column 3: Contact & Action */}
          <div className="space-y-6">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Connect</h4>
            <div className="flex flex-col gap-3 text-sm font-semibold text-slate-400">
              <a href="#contact" className="hover:text-white transition-colors">Send a Message</a>
              <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">{RESUME_DATA.formattedPhone}</a>
            </div>
            
            <button
              onClick={scrollToTop}
              className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold shadow-xs transition-all cursor-pointer group w-fit"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Sub-Row */}
        <div className="pt-8 flex items-center justify-center text-center text-xs font-mono text-slate-500">
          <p>
            © {new Date().getFullYear()} K. S. Keerthana. Crafted with React, TypeScript & Tailwind.
          </p>
        </div>

      </div>
    </footer>
  );
};
