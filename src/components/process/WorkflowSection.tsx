import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  Smartphone,
  Gauge,
  Rocket,
  CheckCircle2
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

export const WorkflowSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Architectural Discovery',
      desc: 'Requirements dissection, RTC latency modeling, offline sync schema design, and technical feasibility validation.',
      icon: Compass,
      badge: 'Discovery'
    },
    {
      step: '02',
      title: 'Design System & JSI Bridges',
      desc: '60 FPS React Native component architecture, native Android TurboModules bridging, and design token integration.',
      icon: Smartphone,
      badge: 'Prototyping'
    },
    {
      step: '03',
      title: 'Full Stack Implementation',
      desc: 'Socket.IO WebSockets, Agora RTC token handlers, Express REST microservices, and Room ORM persistence caching.',
      icon: Cpu,
      badge: 'Engineering'
    },
    {
      step: '04',
      title: 'Instrumentation & Profiling',
      desc: 'Memory leak profiling with Android Studio, battery drain benchmarks, network stress testing, and crash analytics.',
      icon: Gauge,
      badge: 'Hardening'
    },
    {
      step: '05',
      title: 'Production Store Shipping',
      desc: 'Automated CI/CD release pipelines, Google Play Store / App Store compliant signing, and real-time FCM dispatching.',
      icon: Rocket,
      badge: 'Deployment'
    }
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-900 text-white border-b border-blue-800 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-blue-800/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          badgeText="Development Lifecycle"
          badgeVariant="neutral"
          title="Predictable, Scalable"
          highlightedWord="Delivery Pipeline"
          headingFont="outfit"
          darkTheme={true}
          description="A structured, rigorous software engineering methodology refined across 5+ years of production commercial app releases."
        />

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative overflow-hidden w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-22px)] p-8 rounded-3xl bg-blue-950/80 border border-blue-800 shadow-md hover:border-blue-500 hover:bg-blue-950 hover:-translate-y-1 transition-all duration-300 flex flex-col group backdrop-blur-sm"
              >
                {/* Large Background Number Watermark */}
                <div className="absolute -right-4 -bottom-4 text-9xl font-display font-black text-white/[0.03] group-hover:text-white/[0.07] transition-colors pointer-events-none select-none z-0">
                  {step.step}
                </div>

                <div className="relative z-10 flex-grow">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xl font-display font-black text-blue-400 group-hover:text-blue-300 transition-colors">
                      Step {step.step}
                    </span>
                    <div className="p-3 rounded-xl bg-blue-900/50 border border-blue-800 text-blue-300 shadow-xs group-hover:scale-110 group-hover:bg-blue-800 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h4 className="text-base font-semibold text-white mb-2 leading-snug">
                    {step.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-blue-800/50 flex items-center justify-between text-xs font-mono text-blue-300">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span className="font-semibold uppercase tracking-wider">{step.badge}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
