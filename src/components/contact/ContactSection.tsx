import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle
} from 'lucide-react';
import { LinkedInIcon } from '../common/SocialIcons';
import confetti from 'canvas-confetti';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSuccess();
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    });
    setIsSubmitted(true);

    const mailtoUrl = `mailto:${RESUME_DATA.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badgeText="Get In Touch"
          badgeVariant="primary"
          title="Let's Build Something"
          highlightedWord="Extraordinary"
          headingFont="sora"
          description="Whether you have an upcoming mobile initiative, real-time audio/video project, or a high-impact engineering leadership role, my inbox is always open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info & Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-3xl bg-white border border-[#94A3B8]/80 shadow-card hover:shadow-card-hover transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[#F1F5F9] text-[#2563EB] group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold text-[#1D4ED8]/70 uppercase">Direct Email</p>
                  <a
                    href={`mailto:${RESUME_DATA.email}`}
                    className="text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors"
                  >
                    {RESUME_DATA.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy(RESUME_DATA.email, 'email')}
                className="p-2 rounded-xl text-[#2563EB]/60 hover:text-[#2563EB] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="p-6 rounded-3xl bg-white border border-[#94A3B8]/80 shadow-card hover:shadow-card-hover transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[#F1F5F9] text-[#1D4ED8] group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold text-[#1D4ED8]/70 uppercase">Mobile Contact</p>
                  <a
                    href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors"
                  >
                    {RESUME_DATA.formattedPhone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy(RESUME_DATA.phone, 'phone')}
                className="p-2 rounded-xl text-[#2563EB]/60 hover:text-[#2563EB] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="p-6 rounded-3xl bg-white border border-[#94A3B8]/80 shadow-card flex items-center gap-4"
            >
              <div className="p-3.5 rounded-2xl bg-[#F1F5F9] text-[#3B82F6]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono font-bold text-[#1D4ED8]/70 uppercase">Location</p>
                <p className="text-sm font-bold text-[#0F172A]">
                  {RESUME_DATA.location}
                </p>
              </div>
            </motion.div>

            {/* Social Links Bar */}
            <div className="p-4 rounded-2xl bg-white border border-[#94A3B8]/80 shadow-xs flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#1D4ED8]/80 uppercase">Connect on:</span>
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#94A3B8] text-[#2563EB] transition-colors"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={RESUME_DATA.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-emerald-50 border border-[#94A3B8] text-emerald-700 transition-colors"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-[#94A3B8]/80 shadow-card"
          >
            <h3 className="text-xl font-display font-black text-[#0F172A] mb-2">
              Send a Direct Message
            </h3>
            <p className="text-xs text-slate-600 font-mono mb-6">
              Fill in the form below to initiate direct email dispatch.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-[#0F172A] uppercase mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#94A3B8] text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#0F172A] uppercase mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#94A3B8] text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#0F172A] uppercase mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Mobile Architecture Consulting / Lead Engineering Role"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#94A3B8] text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#0F172A] uppercase mb-1.5">
                  Project Details / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your product requirements, timeline, and tech stack..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#94A3B8] text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all font-sans resize-none"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={isSubmitted ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  className="w-full sm:w-auto"
                >
                  {isSubmitted ? 'Message Dispatched!' : 'Send Priority Message'}
                </Button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
