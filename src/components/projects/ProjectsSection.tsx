import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from './ProjectCard';
import { CardStackCarousel, type AppScreen } from './CardStackCarousel';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '../../data/projectsData';
import { soundManager } from '../../utils/audio';

interface ProjectsSectionProps {
  onOpenCaseStudy: (projectId: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenCaseStudy,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);

  // Featured 3D App Screens Showcase (6 Screenshots of the mobile app)
  const appScreens: AppScreen[] = [
    {
      id: 'screen-1',
      title: 'Mamisum App',
      subtitle: 'Relaxed Meat Shopping & Home Delivery',
      badge: 'MAMISUM - 1',
      accentColor: '#FBBF24',
      imageUrl: '/screenshots/1.png',
    },
    {
      id: 'screen-2',
      title: 'Mamisum Storefront',
      subtitle: 'Browse Fresh Meat Categories & Quick Order',
      badge: 'MAMISUM - 2',
      accentColor: '#FBBF24',
      imageUrl: '/screenshots/2.png',
    },
    {
      id: 'screen-3',
      title: 'GillGall EdTech',
      subtitle: 'Central Board of Education & Learning Portal',
      badge: 'GILLGALL - 1',
      accentColor: '#2563EB',
      imageUrl: '/screenshots/3.png',
    },
    {
      id: 'screen-4',
      title: 'GillGall Dashboard',
      subtitle: 'Student Curriculum & Academic Management',
      badge: 'GILLGALL - 2',
      accentColor: '#2563EB',
      imageUrl: '/screenshots/4.jpeg',
    },
    {
      id: 'screen-5',
      title: 'OneGlance Portal',
      subtitle: 'Unified Access & Secure Authentication',
      badge: 'ONEGLANCE - 1',
      accentColor: '#DC2626',
      imageUrl: '/screenshots/5.png',
    },
    {
      id: 'screen-6',
      title: 'OneGlance Interface',
      subtitle: 'Quick Data Visualization & Streamlined UI',
      badge: 'ONEGLANCE - 2',
      accentColor: '#DC2626',
      imageUrl: '/screenshots/6.png',
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Production Portfolio"
          badgeVariant="primary"
          title="Featured Mobile Applications &"
          highlightedWord="System Blueprints"
          headingFont="display"
          darkTheme={true}
          description="Explore 9+ commercial native Android & React Native production architectures. Tap any project to inspect its end-to-end frontend/backend blueprints."
        />

        {/* Featured 3D Screen Deck Banner */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-slate-950 border border-slate-800 shadow-card flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-lg text-left">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#F1F5F9] text-[#2563EB] border border-[#94A3B8]">
              {appScreens[activeCarouselIndex].badge}
            </span>
            <motion.h3 
              key={`title-${activeCarouselIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-3xl font-display font-black text-white mt-3 leading-tight"
            >
              {appScreens[activeCarouselIndex].title}
            </motion.h3>
            <motion.p 
              key={`subtitle-${activeCarouselIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm text-slate-400 mt-3 leading-relaxed"
            >
              {appScreens[activeCarouselIndex].subtitle}. Interact with the 3D mobile stack by clicking any card to bring it forward.
            </motion.p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[#60A5FA] font-bold shadow-xs">
                ⚡ 60 FPS Native Motion
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[#60A5FA] font-bold shadow-xs">
                📱 Multi-Platform UI
              </span>
            </div>
          </div>

          {/* 3D Stack Carousel */}
          <div className="shrink-0">
            <CardStackCarousel
              screens={appScreens}
              activeIndex={activeCarouselIndex}
              setActiveIndex={setActiveCarouselIndex}
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {PROJECT_CATEGORIES.map((cat) => {
            const isSelected = activeFilter === cat.id;
            const count = cat.id === 'all'
              ? PROJECTS_DATA.length
              : PROJECTS_DATA.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundManager.playClick();
                  setActiveFilter(cat.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/20 border border-[#3B82F6]'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  isSelected ? 'bg-[#0F172A] text-white' : 'bg-slate-900 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
