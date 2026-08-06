import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  ChevronDown,
  ChevronUp,
  CheckCircle2
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { EXPERIENCES_DATA } from '../../data/experienceData';
import { soundManager } from '../../utils/audio';

export const ExperienceSection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    soundManager.playClick();
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Career Trajectory"
          badgeVariant="primary"
          title="5+ Years of Commercial"
          highlightedWord="Leadership & Scale"
          headingFont="jakarta"
          description="Chronological engineering journey from foundational Android Java development to Lead Full Stack Mobile Architecture."
        />

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Timeline Center Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-[#94A3B8] -translate-x-1/2 hidden sm:block" />

          <div className="space-y-8 sm:space-y-12">
            {EXPERIENCES_DATA.map((exp, index) => {
              const isExpanded = expandedIndex === index;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row gap-6 items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 top-6 w-9 h-9 rounded-full bg-white border-2 border-[#2563EB] shadow-md items-center justify-center z-10">
                    <Briefcase className="w-4 h-4 text-[#2563EB]" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <div
                      onClick={() => toggleExpand(index)}
                      className={`p-4 sm:p-6 lg:p-7 rounded-3xl bg-white border border-[#94A3B8]/80 shadow-xs hover:shadow-card hover:border-[#2563EB] transition-all duration-300 cursor-pointer ${
                        isExpanded ? 'ring-2 ring-[#2563EB]/20 bg-white shadow-card' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] sm:text-xs font-mono font-bold text-[#2563EB] bg-[#F1F5F9] px-2.5 py-1 rounded-lg border border-[#94A3B8]">
                          {exp.period}
                        </span>
                        <div className="text-slate-400">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-[#2563EB]" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-display font-black text-[#0F172A] mt-1">
                        {exp.role}
                      </h3>

                      <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] mt-1">
                        <span>{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-slate-500 font-normal">
                          <MapPin className="w-3 h-3 text-[#1D4ED8]" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-2">
                        {exp.description}
                      </p>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 pt-4 border-t border-[#2563EB]/10 space-y-3"
                          >
                            <p className="text-xs font-mono uppercase text-[#2563EB] font-bold tracking-wider">
                              Key Highlights & Impact:
                            </p>
                            <ul className="space-y-2">
                              {exp.highlights.map((item: string, i: number) => (
                                <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="pt-2 flex flex-wrap gap-1.5">
                              {exp.skills.map((tech: string, i: number) => (
                                <span
                                  key={i}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F8FAFC] text-[#2563EB] border border-[#94A3B8]/70"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
