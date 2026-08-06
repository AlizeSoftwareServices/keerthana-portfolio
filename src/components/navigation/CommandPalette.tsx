import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Command,
  FolderGit2,
  Cpu,
  Briefcase,
  Mail,
  FileText,
  Terminal,
  Sparkles,
  Phone,
  ArrowRight
} from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { SKILLS_DATA } from '../../data/skillsData';
import { soundManager } from '../../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenProjectCaseStudy: (projectId: string) => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  keywords?: string[];
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onOpenProjectCaseStudy,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Close on ESC, trigger on Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  const navigationItems: CommandItem[] = [
    { id: 'nav-hero', title: 'Home / Overview', category: 'Navigation', icon: Sparkles, action: () => scrollToSection('hero') },
    { id: 'nav-about', title: 'About & Engineering Philosophy', category: 'Navigation', icon: Briefcase, action: () => scrollToSection('about') },
    { id: 'nav-skills', title: 'Tech Stack & Skills Matrix', category: 'Navigation', icon: Cpu, action: () => scrollToSection('skills') },
    { id: 'nav-projects', title: 'Featured Projects Showcase', category: 'Navigation', icon: FolderGit2, action: () => scrollToSection('projects') },
    { id: 'nav-experience', title: 'Career Experience Timeline', category: 'Navigation', icon: Briefcase, action: () => scrollToSection('experience') },
    { id: 'nav-process', title: 'Development Lifecycle Workflow', category: 'Navigation', icon: Sparkles, action: () => scrollToSection('process') },
    { id: 'nav-terminal', title: 'Interactive Developer Terminal', category: 'Navigation', icon: Terminal, action: () => scrollToSection('terminal') },
    { id: 'nav-contact', title: 'Contact & Hire Keerthana', category: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },
    { id: 'act-resume', title: 'View & Download Resume (PDF)', category: 'Actions', icon: FileText, action: onOpenResume },
    { id: 'act-email', title: 'Email: keerthanasrivatsa@gmail.com', category: 'Actions', icon: Mail, action: () => { window.location.href = 'mailto:keerthanasrivatsa@gmail.com'; } },
    { id: 'act-call', title: 'Call Direct: +91 85268 38993', category: 'Actions', icon: Phone, action: () => { window.location.href = 'tel:+918526838993'; } },
  ];

  const projectItems: CommandItem[] = PROJECTS_DATA.map(p => ({
    id: `proj-${p.id}`,
    title: p.title,
    subtitle: `${p.tagline} • Stack: ${p.techStack.join(', ')}`,
    category: 'Projects',
    keywords: [...p.techStack, p.description, p.tagline, p.category],
    icon: FolderGit2,
    action: () => {
      onOpenProjectCaseStudy(p.id);
    }
  }));

  const skillItems: CommandItem[] = SKILLS_DATA.map(s => ({
    id: `skill-${s.name}`,
    title: `${s.name} (${s.level}% Proficiency)`,
    subtitle: `${s.category.toUpperCase()} • ${s.experienceYears} • ${s.description}`,
    category: 'Skills',
    keywords: [s.name, s.category, s.description, ...s.projectsUsedIn],
    icon: Cpu,
    action: () => scrollToSection('skills')
  }));

  const allItems: CommandItem[] = [...navigationItems, ...projectItems, ...skillItems];

  const filteredItems = allItems.filter(item => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const titleMatch = item.title.toLowerCase().includes(q);
    const subMatch = item.subtitle ? item.subtitle.toLowerCase().includes(q) : false;
    const catMatch = item.category.toLowerCase().includes(q);
    const keyMatch = item.keywords ? item.keywords.some(k => k.toLowerCase().includes(q)) : false;
    return titleMatch || subMatch || catMatch || keyMatch;
  });

  const handleSelect = (index: number) => {
    if (filteredItems[index]) {
      soundManager.playClick();
      filteredItems[index].action();
      onClose();
    }
  };

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col"
          >
            {/* Search Input Box */}
            <div className="flex items-center px-5 py-4 border-b border-slate-100 bg-slate-50/70">
              <Search className="w-5 h-5 text-indigo-600 mr-3.5 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Type a command, project, skill (e.g. Agora, React Native, Kotlin)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex(prev => (prev + 1) % Math.max(filteredItems.length, 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex(prev => (prev - 1 + filteredItems.length) % Math.max(filteredItems.length, 1));
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSelect(selectedIndex);
                  } else if (e.key === 'Escape') {
                    onClose();
                  }
                }}
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-base font-sans font-medium"
              />
              <span className="hidden sm:flex items-center gap-1 text-[11px] uppercase font-mono px-2 py-0.5 rounded bg-slate-200/80 text-slate-700 font-semibold border border-slate-300/60">
                ESC
              </span>
            </div>

            {/* List of Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5 divide-y divide-slate-100 custom-scrollbar">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  <p className="text-sm font-semibold text-slate-800">No matching results for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-slate-400 mt-1">Try &lsquo;React Native&rsquo;, &lsquo;Agora&rsquo;, &lsquo;Projects&rsquo;, or &lsquo;Resume&rsquo;</p>
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(idx)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-50/80 border border-indigo-200 text-indigo-900'
                          : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`p-2 rounded-xl ${isSelected ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate text-slate-900">{item.title}</p>
                          {item.subtitle && (
                            <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-3">
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80 font-semibold">
                          {item.category}
                        </span>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-0.5 text-indigo-600' : 'text-slate-300 opacity-0'}`} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer status bar */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
              <div className="flex items-center gap-4 font-medium">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 font-semibold">
                <Command className="w-3.5 h-3.5" />
                <span>Raycast Spotlight</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
