import React from 'react';
import { motion } from 'framer-motion';

import type { Project } from '../../data/projectsData';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
}) => {
  const rowIndex = Math.floor(index / 3);
  const colIndex = index % 3;
  const isLeftToRight = rowIndex % 2 === 0;
  
  // Use a subtle 30px slide to prevent cards from colliding/crossing boundaries
  const initialX = isLeftToRight ? -30 : 30;
  
  // Smart wave stagger: 
  // If sliding from Left, leftmost card (col 0) appears first.
  // If sliding from Right, rightmost card (col 2) appears first.
  const staggerDelay = isLeftToRight ? colIndex * 0.15 : (2 - colIndex) * 0.15;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: staggerDelay }}
      className="group relative bg-white border border-[#94A3B8]/80 rounded-3xl p-4 sm:p-6 lg:p-7 shadow-card hover:shadow-2xl hover:border-[#2563EB] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Header & Tagline */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#2563EB] bg-[#F1F5F9] px-2.5 py-1 rounded-full border border-[#94A3B8]">
              {project.period}
            </span>
            <h3 className="text-lg sm:text-xl font-display font-black text-[#0F172A] mt-2.5 group-hover:text-[#2563EB] transition-colors leading-tight">
              {project.title}
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-[#2563EB] bg-[#FFFFFF] border border-[#94A3B8] px-2.5 py-1 rounded-md shrink-0">
            {project.badge}
          </span>
        </div>

        {/* Project Tagline & Summary */}
        <p className="text-[11px] sm:text-xs font-semibold text-slate-800 mb-2">
          {project.tagline}
        </p>
        <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
          {project.description}
        </p>

        {/* Highlight Stats */}
        {project.stats && project.stats.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-4 p-3 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/60">
            {project.stats.slice(0, 2).map((m, idx) => (
              <div key={idx}>
                <span className="block text-xs font-bold text-[#2563EB] font-mono">{m.value}</span>
                <span className="text-[10px] text-slate-500 line-clamp-1">{m.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.map((tech, i) => (
            <span
              key={i}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F8FAFC] text-[#5A1223] border border-[#94A3B8]/60 font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
