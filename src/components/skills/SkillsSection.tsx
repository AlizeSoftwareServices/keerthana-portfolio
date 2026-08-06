import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Server,
  Video,
  Database,
  Wrench,
  Layers,
  FolderOpen
} from 'lucide-react';

// Official brand/tech icons from react-icons
import { SiReact, SiAndroid, SiKotlin, SiMaterialdesign, SiAgora, SiSocketdotio, SiFirebase, SiNodedotjs, SiPostman, SiTypescript, SiMongodb, SiMysql, SiSqlite, SiAndroidstudio, SiGithub } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbNetwork } from 'react-icons/tb';

import { SectionHeading } from '../common/SectionHeading';
import { SKILLS_DATA, SKILL_CATEGORIES } from '../../data/skillsData';
import { soundManager } from '../../utils/audio';

// Map each skill's iconName to its official brand icon + brand color
const SKILL_ICON_MAP: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  // React Native → React icon (cyan/blue)
  'React Native': {
    icon: <SiReact size={20} />,
    color: '#61DAFB',
    bg: '#EFF9FE',
  },
  // Android SDK → Android icon (green)
  'Android SDK (Java & Kotlin)': {
    icon: <SiAndroid size={20} />,
    color: '#3DDC84',
    bg: '#EDFCF2',
  },
  // Kotlin → Kotlin icon (purple/orange gradient, use purple)
  'Kotlin': {
    icon: <SiKotlin size={20} />,
    color: '#7F52FF',
    bg: '#F3EEFF',
  },
  // Java → Duke/coffee, use Java icon
  'Java (JDK 8/11/17)': {
    icon: <FaJava size={20} />,
    color: '#ED8B00',
    bg: '#FFF7ED',
  },
  // Material Design
  'Material Design & Layouts': {
    icon: <SiMaterialdesign size={20} />,
    color: '#757575',
    bg: '#F5F5F5',
  },
  // Agora SDK
  'Agora SDK (Voice & Video RTC)': {
    icon: <SiAgora size={20} />,
    color: '#099DFD',
    bg: '#EFF8FF',
  },
  // Socket.IO
  'Socket.IO & WebSockets': {
    icon: <SiSocketdotio size={20} />,
    color: '#010101',
    bg: '#F4F4F4',
  },
  // Firebase Cloud Messaging
  'Firebase Cloud Messaging (FCM)': {
    icon: <SiFirebase size={20} />,
    color: '#FFCA28',
    bg: '#FFFDE7',
  },
  // Node.js & Express.js
  'Node.js & Express.js': {
    icon: <SiNodedotjs size={20} />,
    color: '#339933',
    bg: '#EDFCF2',
  },
  // RESTful API — use Postman as representative icon
  'RESTful API Architecture': {
    icon: <SiPostman size={20} />,
    color: '#FF6C37',
    bg: '#FFF3EE',
  },
  // Retrofit & Volley — use generic network/share
  'Retrofit & Volley': {
    icon: <TbNetwork size={20} />,
    color: '#48B983',
    bg: '#EDFCF4',
  },
  // JavaScript & TypeScript
  'JavaScript (ES6+) & TypeScript': {
    icon: <SiTypescript size={20} />,
    color: '#3178C6',
    bg: '#EFF6FF',
  },
  // MongoDB
  'MongoDB & Mongoose': {
    icon: <SiMongodb size={20} />,
    color: '#47A248',
    bg: '#EDFCF2',
  },
  // Firebase Auth/Firestore/Storage
  'Firebase (Auth, Firestore, Storage)': {
    icon: <SiFirebase size={20} />,
    color: '#FFCA28',
    bg: '#FFFDE7',
  },
  // MySQL
  'MySQL & Relational Design': {
    icon: <SiMysql size={20} />,
    color: '#4479A1',
    bg: '#EFF6FF',
  },
  // SQLite & Room ORM
  'SQLite & Room ORM': {
    icon: <SiSqlite size={20} />,
    color: '#003B57',
    bg: '#EFF6FF',
  },
  // Android Studio
  'Android Studio & Gradle': {
    icon: <SiAndroidstudio size={20} />,
    color: '#3DDC84',
    bg: '#EDFCF2',
  },
  // Git & GitHub
  'Git & GitHub Collaboration': {
    icon: <SiGithub size={20} />,
    color: '#181717',
    bg: '#F6F8FA',
  },
};

const categoryIcons: Record<string, React.ReactNode> = {
  all: <Layers className="w-4 h-4" />,
  mobile: <Smartphone className="w-4 h-4" />,
  realtime: <Video className="w-4 h-4" />,
  backend: <Server className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  tools: <Wrench className="w-4 h-4" />,
};

const categoryLabel: Record<string, string> = {
  mobile: 'Mobile',
  realtime: 'Real-Time',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools',
};

const categoryColors: Record<string, string> = {
  mobile: 'bg-blue-50 text-blue-700',
  realtime: 'bg-purple-50 text-purple-700',
  backend: 'bg-green-50 text-green-700',
  database: 'bg-amber-50 text-amber-700',
  tools: 'bg-slate-100 text-slate-600',
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800 border-b border-slate-700">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Technology Arsenal"
          badgeVariant="primary"
          title="Skills &"
          highlightedWord="Technical Abilities"
          headingFont="space"
          darkTheme={true}
          description="Full-stack mobile toolkit built over 5+ years across 9+ production applications."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 border ${
                  isSelected
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500 hover:text-white'
                }`}
              >
                {categoryIcons[cat.id]}
                <span>{cat.label}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-md font-semibold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const skillIcon = SKILL_ICON_MAP[skill.name];
              const projectCount = skill.projectsUsedIn.length;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-md transition-all duration-300 group"
                  style={{ '--hover-bg': skillIcon?.bg ?? '#F8FAFC' } as React.CSSProperties}
                >
                  {/* Expanding Wave Background Layer */}
                  <div className="absolute inset-0 z-0 bg-[var(--hover-bg)] transition-all duration-[600ms] ease-out [clip-path:circle(0%_at_0%_100%)] group-hover:[clip-path:circle(150%_at_0%_100%)]" />

                  {/* Content wrapper with z-10 */}
                  <div className="relative z-10">
                    {/* Header: Icon + Name */}
                    <div className="flex items-start gap-4 mb-3">
                    {/* Brand icon box */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs transition-all group-hover:scale-110 group-hover:bg-white duration-300"
                      style={{
                        backgroundColor: skillIcon?.bg ?? '#F8FAFC',
                        color: skillIcon?.color ?? '#64748B',
                      }}
                    >
                      {skillIcon?.icon ?? <Server size={20} />}
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 leading-tight mb-1">
                        {skill.name}
                      </h4>
                      <span className={`inline-block text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full transition-colors ${
                        categoryColors[skill.category] ?? 'bg-slate-100 text-slate-600 group-hover:bg-white'
                      }`}>
                        {categoryLabel[skill.category] ?? skill.category}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-3">
                    {skill.description}
                  </p>

                  {/* Footer: project count */}
                  <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100">
                    <FolderOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-500">
                      Used in{' '}
                      <span className="font-semibold text-slate-800">
                        {projectCount === 1
                          ? '1 project'
                          : `${projectCount} projects`}
                      </span>
                    </span>
                  </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
