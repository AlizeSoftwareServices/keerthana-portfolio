import React from 'react';
import {
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Server,
  Database,
  Smartphone,
  Radio,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { PROJECTS_DATA } from '../../data/projectsData';

interface CaseStudyModalProps {
  projectId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  projectId,
  isOpen,
  onClose,
}) => {
  const project = PROJECTS_DATA.find((p) => p.id === projectId);

  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="4xl"
      title={
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="primary">{project.categoryLabel}</Badge>
          <span className="text-xs font-mono text-slate-500 font-semibold">{project.period}</span>
        </div>
      }
      subtitle={project.title}
    >
      <div className="space-y-8 font-sans">
        
        {/* Project Header Banner */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 leading-tight">
            {project.tagline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Stats Grid */}
        {project.stats && project.stats.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.stats.map((stat, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-center"
              >
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                  {stat.label}
                </span>
                <span className="text-xl sm:text-2xl font-display font-black text-indigo-600">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* System Architecture Blueprint */}
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 mb-4 font-display font-bold text-base">
            <Layers className="w-5 h-5" />
            <span>System Architecture & Pipeline</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 mb-1.5">
                <Smartphone className="w-4 h-4" />
                <span>Frontend Layer</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {project.architecture.frontend}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-600 mb-1.5">
                <Server className="w-4 h-4" />
                <span>Backend Engine</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {project.architecture.backend}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 mb-1.5">
                <Database className="w-4 h-4" />
                <span>Data Storage</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {project.architecture.database}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-700 mb-1.5">
                <Radio className="w-4 h-4" />
                <span>Real-Time Protocol</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {project.architecture.realtime}
              </p>
            </div>
          </div>
        </div>

        {/* Engineering Challenges & Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Challenges Box */}
          <div className="p-5 rounded-3xl bg-rose-50/60 border border-rose-200/80">
            <div className="flex items-center gap-2 text-rose-700 font-bold text-sm mb-3">
              <AlertTriangle className="w-4 h-4" />
              <span>Engineering Challenges</span>
            </div>
            <ul className="space-y-2.5">
              {project.challenges.map((c, i) => (
                <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Box */}
          <div className="p-5 rounded-3xl bg-emerald-50/60 border border-emerald-200/80">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-3">
              <CheckCircle2 className="w-4 h-4" />
              <span>Architectural Solutions</span>
            </div>
            <ul className="space-y-2.5">
              {project.solutions.map((s, i) => (
                <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Key Features List */}
        <div>
          <h4 className="text-sm font-bold font-display text-slate-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Key Shipped Capabilities</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.features.map((feat, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-2.5 text-xs font-semibold text-slate-800"
              >
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Footer */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
          >
            Close Blueprint
          </Button>
        </div>

      </div>
    </Modal>
  );
};
