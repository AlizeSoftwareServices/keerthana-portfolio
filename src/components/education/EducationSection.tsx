import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  Building,
  CheckCircle2,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { RESUME_DATA } from '../../data/resumeData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Academic Pedigree"
          badgeVariant="primary"
          title="Education & Academic"
          highlightedWord="Distinction"
          headingFont="cinzel"
          description="Strong computer science & mathematical foundations with consistent First Class with Distinction honours."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESUME_DATA.education.map((edu, index) => {
            const isMCA = edu.degree.includes('MCA');

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                  isMCA
                    ? 'bg-gradient-to-br from-[#F1F5F9] via-white to-[#F8FAFC] border-2 border-[#2563EB]/40 shadow-card hover:shadow-card-hover'
                    : 'bg-white border border-[#94A3B8]/80 shadow-card hover:shadow-card-hover'
                }`}
              >
                {/* Highlight Badge for MCA */}
                {isMCA && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-[#2563EB] text-[#94A3B8] text-[11px] font-mono font-bold shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#94A3B8]" />
                    <span>Distinction • 8.53 CGPA</span>
                  </div>
                )}

                <div>
                  {/* Header Icon & Year */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl ${isMCA ? 'bg-[#2563EB] text-[#94A3B8]' : 'bg-[#F1F5F9] text-[#2563EB]'}`}>
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#2563EB] bg-[#F1F5F9] border border-[#94A3B8] px-3 py-1 rounded-full font-bold">
                      <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>{edu.year}</span>
                    </div>
                  </div>

                  {/* Degree Title */}
                  <h3 className="text-xl font-display font-black text-[#0F172A] leading-tight">
                    {edu.degree}
                  </h3>

                  {/* Institution & University */}
                  <div className="mt-2 space-y-1">
                    <p className="text-xs font-bold text-[#2563EB] flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      <span>{edu.institution}</span>
                    </p>
                    <p className="text-xs font-mono text-slate-500 pl-5">
                      Affiliated to {edu.universityOrBoard}
                    </p>
                  </div>

                  {/* Score Banner */}
                  <div className="mt-4 p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/70 shadow-xs flex items-center justify-between">
                    <span className="text-xs font-mono text-[#1D4ED8]/80 uppercase tracking-wider font-bold">
                      Academic Score
                    </span>
                    <span className="text-base font-display font-black text-[#2563EB]">
                      {edu.score}
                    </span>
                  </div>

                  {/* Highlights / Specialization */}
                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[#2563EB]/10 space-y-2">
                      <p className="text-xs font-mono uppercase text-[#2563EB]/70 font-bold tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Key Coursework & Highlights</span>
                      </p>
                      <ul className="space-y-1.5">
                        {edu.highlights.map((h, i) => (
                          <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-[#2563EB]/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Year</span>
                  <span className="text-[#2563EB] font-bold">{edu.year}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
