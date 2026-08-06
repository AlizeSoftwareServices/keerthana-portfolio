import { useState, useEffect } from 'react';
import { IntroPreloader } from './components/common/IntroPreloader';
import { Navbar } from './components/navigation/Navbar';
import { CommandPalette } from './components/navigation/CommandPalette';
import { HeroSection } from './components/hero/HeroSection';
import { MetricsGrid } from './components/metrics/MetricsGrid';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { EducationSection } from './components/education/EducationSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { CaseStudyModal } from './components/projects/CaseStudyModal';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { WorkflowSection } from './components/process/WorkflowSection';

import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/footer/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  // Global keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenCaseStudy = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsCaseStudyOpen(true);
  };

  const handleOpenResume = () => {
    window.open('https://drive.google.com/file/d/1q2Cesq6My2T-5GKgNCdzEFz3_BNuRuGr/view?usp=sharing', '_blank');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-[#2563EB]/20 selection:text-[#0F172A] overflow-x-hidden font-sans">
      
      {/* Live Animated Intro Preloader on every initial load & refresh */}
      {showIntro && (
        <IntroPreloader onComplete={() => setShowIntro(false)} />
      )}

      <Navbar />

      {/* Main Content Sections with Distinct Color Palettes */}
      <main className="relative z-10">
        
        <HeroSection
          onNavigateToProjects={() => scrollToSection('projects')}
        />

        {/* Section 2: Metrics Strip (Soft Slate #F1F5F9) */}
        <MetricsGrid />

        <AboutSection
          onOpenResume={handleOpenResume}
        />

        {/* Section 4: Skills & Abilities (Pure White #FFFFFF) */}
        <SkillsSection />

        {/* Section 5: Education & Academics (Cool Ice-Zinc Surface #F8FAFC) */}
        <EducationSection />

        {/* Section 6: Featured Projects (Crisp Slate Surface #F6F8FC) */}
        <ProjectsSection
          onOpenCaseStudy={handleOpenCaseStudy}
        />

        {/* Section 7: Work Experience Timeline (Pure White #FFFFFF) */}
        <ExperienceSection />

        {/* Section 8: Delivery Pipeline & Process (Soft Slate #F8FAFC) */}
        <WorkflowSection />



        {/* Section 10: Get In Touch (Soft Tint #F8FAFC) */}
        <ContactSection />
      </main>

      {/* Clean Footer */}
      <Footer />

      {/* Global Modals */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => {
          setIsCommandPaletteOpen(false);
          handleOpenResume();
        }}
        onOpenProjectCaseStudy={(projId) => {
          setIsCommandPaletteOpen(false);
          handleOpenCaseStudy(projId);
        }}
      />

      <CaseStudyModal
        projectId={selectedProjectId}
        isOpen={isCaseStudyOpen}
        onClose={() => setIsCaseStudyOpen(false)}
      />
    </div>
  );
}

export default App;
