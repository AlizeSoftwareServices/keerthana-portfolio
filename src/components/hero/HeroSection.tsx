import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Code2,
  Mail,
  Smartphone,
  Database,
  Terminal,
  Zap,
  Layers
} from 'lucide-react';
import { LinkedInIcon } from '../common/SocialIcons';
import { Button } from '../common/Button';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

interface HeroSectionProps {
  onNavigateToProjects: () => void;

}

const ROLES = [
  'React Native Developer',
  'Android (Java/Kotlin) Developer',
  'Full Stack Mobile Engineer',
  'Agora RTC Specialist'
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateToProjects,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < currentRole.length) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 55);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 25);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '9+', label: 'Apps Shipped' },
    { value: '8.53', label: 'MCA CGPA' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden"
    >
      {/* Enhanced Smooth Gradient Background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-40 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] bg-slate-200/50 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Elements Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[8%] text-[#2563EB]/15"
        >
          <Code2 size={48} />
        </motion.div>
        
        <motion.div
          animate={{ y: [0, 40, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[60%] left-[5%] text-[#64748B]/15"
        >
          <Terminal size={56} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] right-[45%] text-[#3B82F6]/10"
        >
          <Smartphone size={64} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 35, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[20%] left-[45%] text-[#94A3B8]/15"
        >
          <Database size={52} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-[25%] right-[8%] w-16 h-16 border-4 border-[#3B82F6]/10 rounded-2xl"
        />
        
        <motion.div
          animate={{ y: [0, 25, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          className="absolute bottom-[30%] right-[12%] w-12 h-12 rounded-full border-4 border-[#94A3B8]/15"
        />

        {/* 2 New Floating Elements */}
        <motion.div
          animate={{ y: [0, -35, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[45%] left-[25%] text-[#F59E0B]/15"
        >
          <Zap size={44} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-[15%] right-[30%] text-[#10B981]/15"
        >
          <Layers size={50} />
        </motion.div>
      </div>


      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — main content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >


            {/* Name & title */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-slate-900 leading-[1.1] tracking-tight mb-3">
              K. S. Keerthana
            </h1>

            {/* Dynamic role */}
            <div className="h-9 flex items-center mb-5">
              <p className="text-lg sm:text-xl text-[#2563EB] font-semibold font-mono">
                {displayText}
                <span className="inline-block w-0.5 h-5 bg-[#2563EB] ml-0.5 animate-pulse" />
              </p>
            </div>

            {/* Bio */}
            <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-8">
              Senior Mobile & Full Stack Developer with 5+ years building production-grade Android and React Native applications. Specializing in real-time communication (Agora RTC), WebSockets, and high-performance mobile UI.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
              {stats.map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-7">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>{RESUME_DATA.location}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <Button
                variant="outline"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                onClick={onNavigateToProjects}
              >
                View Projects
              </Button>

              <a
                href={`mailto:${RESUME_DATA.email}`}
                onClick={() => soundManager.playClick()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-blue-50 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={RESUME_DATA.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#2563EB] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </a>
              <span className="text-slate-200">|</span>
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="text-xs font-semibold text-slate-600 hover:text-[#2563EB] transition-colors"
              >
                {RESUME_DATA.email}
              </a>
            </div>
          </motion.div>          {/* Right — Profile Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border-8 border-white shadow-2xl bg-slate-200">
              <img 
                src="/profile.png" 
                alt="Profile" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10 pointer-events-none" />
            </div>
            
            {/* Floating UI Elements around Image */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expertise</p>
                <p className="text-sm font-black text-slate-800">Mobile & Web</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
