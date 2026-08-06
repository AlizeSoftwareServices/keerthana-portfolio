import React, { useState } from 'react';
import {
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { RESUME_DATA } from '../../data/resumeData';
import { EXPERIENCES_DATA } from '../../data/experienceData';
import { soundManager } from '../../utils/audio';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    soundManager.playClick();
    window.print();
  };

  const handleCopyFormatted = () => {
    soundManager.playClick();
    const text = `
${RESUME_DATA.name} - ${RESUME_DATA.title}
Email: ${RESUME_DATA.email} | Phone: ${RESUME_DATA.formattedPhone} | Location: ${RESUME_DATA.location}

SUMMARY:
${RESUME_DATA.bio}

CORE COMPETENCIES:
${RESUME_DATA.coreCompetencies.join('\n• ')}

EXPERIENCE:
${EXPERIENCES_DATA.map(e => `• ${e.role} at ${e.company} (${e.period}) - ${e.location}\n  ${e.highlights.join('\n  ')}`).join('\n\n')}

EDUCATION:
${RESUME_DATA.education.map(edu => `• ${edu.degree} - ${edu.institution} (${edu.year}) - ${edu.score}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="4xl"
      title={
        <div className="flex items-center gap-3">
          <span className="font-display font-black text-xl text-slate-900">
            Executive Curriculum Vitae
          </span>
          <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            ATS Verified
          </span>
        </div>
      }
      subtitle="K. S. Keerthana • 5+ Years Lead Mobile & Frontend Architect"
    >
      <div className="space-y-6 font-sans">
        
        {/* Action Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90">
          <p className="text-xs text-slate-500 font-mono">
            Print-ready layout formatted for executive review & ATS parsers.
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
              onClick={handleCopyFormatted}
            >
              {copied ? 'Copied CV Text' : 'Copy Text'}
            </Button>

            <Button
              variant="primary"
              size="sm"
              icon={<Printer className="w-3.5 h-3.5" />}
              onClick={handlePrint}
            >
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* Paper Resume View */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm text-slate-800 space-y-6">
          
          {/* Header */}
          <div className="border-b border-slate-200 pb-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-black text-slate-900">
                {RESUME_DATA.name}
              </h1>
              <p className="text-base font-bold text-indigo-600 mt-0.5">
                {RESUME_DATA.title}
              </p>
            </div>

            <div className="text-xs font-mono text-slate-600 space-y-1 text-center sm:text-right">
              <p className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-indigo-600" />
                <span>{RESUME_DATA.email}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Phone className="w-3.5 h-3.5 text-cyan-600" />
                <span>{RESUME_DATA.formattedPhone}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{RESUME_DATA.location}</span>
              </p>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-xs font-mono uppercase font-bold tracking-wider text-slate-400 mb-2">
              Executive Profile
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {RESUME_DATA.bio}
            </p>
          </div>

          {/* Core Technical Competencies */}
          <div>
            <h3 className="text-xs font-mono uppercase font-bold tracking-wider text-slate-400 mb-2">
              Core Technical Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {RESUME_DATA.coreCompetencies.map((comp, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                  <span className="text-slate-700 font-medium">{comp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Commercial Experience */}
          <div>
            <h3 className="text-xs font-mono uppercase font-bold tracking-wider text-slate-400 mb-3">
              Commercial Experience
            </h3>
            <div className="space-y-4">
              {EXPERIENCES_DATA.map((exp, i) => (
                <div key={i} className="border-l-2 border-indigo-500 pl-4 py-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">{exp.role}</h4>
                    <span className="text-xs font-mono font-semibold text-slate-500">{exp.period}</span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-600 mb-1.5">{exp.company} • {exp.location}</p>
                  <ul className="space-y-1">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                        <span className="text-indigo-600 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono uppercase font-bold tracking-wider text-slate-400 mb-2">
              Education & Academic Distinction
            </h3>
            <div className="space-y-2">
              {RESUME_DATA.education.map((edu, i) => (
                <div key={i} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <strong className="text-slate-900 block">{edu.degree}</strong>
                    <span className="text-slate-500">{edu.institution} ({edu.year})</span>
                  </div>
                  <span className="font-mono font-bold text-indigo-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </Modal>
  );
};
