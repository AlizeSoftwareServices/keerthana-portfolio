import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Zap,
  Lock,
  Smartphone,
  Mail,
  MapPin,
  FileText,
  MessageCircle
} from 'lucide-react';
import { LinkedInIcon } from '../common/SocialIcons';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Developer Profile"
          badgeVariant="primary"
          title="About Me &"
          highlightedWord="Engineering Craft"
          headingFont="fraunces"
          highlightStyle="italic"
          description="Transforming intricate product requirements into bulletproof, high-concurrency mobile applications."
        />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Executive Narrative & Bio (Col 7) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7 bg-white border border-[#94A3B8]/80 rounded-3xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[#2563EB] mb-4 font-mono text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span>Architectural Overview</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-[#0F172A] leading-snug mb-4">
                Designing mission-critical mobile ecosystems where every millisecond counts.
              </h3>

              <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a <strong className="text-[#0F172A] font-bold">Full Stack Mobile Application Developer</strong> with over 5+ years of production experience architecting native Android (Java/Kotlin) applications and cross-platform React Native systems.
                </p>
                <p>
                  My core specialization centers on <strong className="text-[#2563EB] font-bold">low-latency real-time voice & video calling (Agora RTC)</strong>, high-concurrency WebSockets with Socket.IO, offline-first Room persistence, and seamless end-to-end payment gateway integrations.
                </p>
                <p>
                  I bridge the gap between complex backend architectures (Node.js microservices, MongoDB, Firebase) and silky-smooth 60 FPS mobile interfaces.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2563EB]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="md"
                  icon={<FileText className="w-4 h-4" />}
                  onClick={onOpenResume}
                >
                  Download Resume
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#94A3B8] text-[#2563EB] transition-colors"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={RESUME_DATA.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-emerald-50 border border-[#94A3B8] text-emerald-700 transition-colors"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Personal Contact Attributes & Quick Info (Col 5) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-5 bg-white border border-[#94A3B8]/80 rounded-3xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
              </div>

              <h4 className="text-xl font-display font-black text-[#0F172A] mb-1">
                K. S. Keerthana
              </h4>
              <p className="text-sm font-bold text-[#2563EB] mb-5">
                {RESUME_DATA.title}
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#F1F5F9] text-[#2563EB]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#1D4ED8]/70 uppercase font-bold">Email Address</p>
                    <a href={`mailto:${RESUME_DATA.email}`} className="text-xs font-bold text-[#0F172A] hover:text-[#2563EB] truncate block">
                      {RESUME_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#F1F5F9] text-[#1D4ED8]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#1D4ED8]/70 uppercase font-bold">Primary Location</p>
                    <p className="text-xs font-bold text-[#0F172A] truncate">
                      {RESUME_DATA.location}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#94A3B8]/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#F1F5F9] text-[#3B82F6]">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#1D4ED8]/70 uppercase font-bold">Direct Phone</p>
                    <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`} className="text-xs font-bold text-[#0F172A] hover:text-[#2563EB] truncate block">
                      {RESUME_DATA.formattedPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#2563EB]/10 grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#94A3B8]/60">
                <span className="block text-xl font-display font-black text-[#0F172A]">5+ Yrs</span>
                <span className="text-[11px] text-[#2563EB] font-mono font-bold">Mobile Dev</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#94A3B8]/60">
                <span className="block text-xl font-display font-black text-[#2563EB]">9+ Apps</span>
                <span className="text-[11px] text-[#2563EB] font-mono font-bold">Shipped</span>
              </div>
            </div>
          </motion.div>

          {/* 4 Core Architectural Pillars */}
          {[
            {
              title: 'Native 60 FPS Performance',
              desc: 'Bridging React Native TurboModules and native Android Java/Kotlin threads to eliminate layout stutter and UI thread drops.',
              icon: Smartphone,
              accent: 'text-[#2563EB]',
              bg: 'bg-[#F1F5F9]',
              border: 'border-[#94A3B8]'
            },
            {
              title: 'Sub-120ms Agora RTC Audio/Video',
              desc: 'Real-time media streaming pipelines with adaptive bitrate switching, token security, and crystal-clear channel resilience.',
              icon: Zap,
              accent: 'text-[#1D4ED8]',
              bg: 'bg-[#F1F5F9]',
              border: 'border-[#94A3B8]'
            },
            {
              title: 'Resilient Offline Synchronization',
              desc: 'Robust local data persistence using Room ORM & SQLite with bidirectional conflict resolution when connection is restored.',
              icon: Layers,
              accent: 'text-[#3B82F6]',
              bg: 'bg-[#F1F5F9]',
              border: 'border-[#94A3B8]'
            },
            {
              title: 'Enterprise Cryptographic Auth',
              desc: 'Zero mobile-number disclosure architectures utilizing cryptographically generated Unique ID sessions and JWT microservices.',
              icon: Lock,
              accent: 'text-[#2563EB]',
              bg: 'bg-[#F1F5F9]',
              border: 'border-[#94A3B8]'
            }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`md:col-span-3 bg-white border ${pillar.border} rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className={`w-10 h-10 rounded-2xl ${pillar.bg} ${pillar.accent} flex items-center justify-center mb-4 shadow-xs`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-display font-bold text-[#0F172A] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};
