import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal as TerminalIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionHeading } from '../common/SectionHeading';
import { RESUME_DATA } from '../../data/resumeData';
import { soundManager } from '../../utils/audio';

interface TerminalHistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalHistoryItem[]>([
    {
      id: 'welcome',
      command: 'welcome',
      output: (
        <div className="space-y-1 text-xs">
          <p className="text-[#94A3B8] font-bold">
            Keerthana Interactive Developer Console v2.5.0 (zsh/arm64)
          </p>
          <p className="text-[#FFDFCF]/75">
            Type <span className="text-[#94A3B8] font-bold font-mono">help</span> to list available commands or <span className="text-emerald-400 font-bold font-mono">sudo hire</span> for priority recruiter fast-track.
          </p>
        </div>
      )
    }
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandList, setCommandList] = useState<string[]>([]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    soundManager.playClick();
    setCommandList((prev) => [...prev, cleanCmd]);
    setHistoryIndex(-1);

    let output: React.ReactNode;

    switch (cleanCmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-white font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[#FFDFCF]/90">
              <div><span className="text-[#94A3B8] font-bold">skills</span> - View verified technology stack</div>
              <div><span className="text-[#94A3B8] font-bold">projects</span> - List 9+ commercial production systems</div>
              <div><span className="text-[#94A3B8] font-bold">experience</span> - View 5+ years career timeline</div>
              <div><span className="text-[#94A3B8] font-bold">education</span> - View MCA (8.53 CGPA) & Academics</div>
              <div><span className="text-[#94A3B8] font-bold">contact</span> - Direct email & phone details</div>
              <div><span className="text-emerald-400 font-bold">sudo hire</span> - Direct recruiter fast-track</div>
              <div><span className="text-[#94A3B8] font-bold">clear</span> - Clear terminal logs</div>
            </div>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-xs font-mono text-[#FFDFCF]/90">
            <p className="text-[#94A3B8] font-bold">Production-Proven Stack:</p>
            <p>• Mobile: React Native (CLI/Expo), Android SDK (Java & Kotlin), Jetpack Components</p>
            <p>• Real-Time: Agora RTC Voice/Video Streaming, Socket.IO WebSockets</p>
            <p>• Backend: Node.js, Express.js, RESTful Microservices, JWT Auth</p>
            <p>• Databases: MongoDB, Firebase Firestore, SQLite, Room ORM</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1.5 text-xs font-mono text-[#FFDFCF]/90">
            <p className="text-[#94A3B8] font-bold">Shipped Commercial Products (9+):</p>
            <p>1. <span className="text-white font-bold">Unique ID Chat & Video</span>: Real-time Agora RTC calling with zero-phone auth</p>
            <p>2. <span className="text-white font-bold">NurseryApp</span>: Botanical e-commerce marketplace & vendor inventory</p>
            <p>3. <span className="text-white font-bold">Mamisum</span>: Meat delivery & recurring subscription system</p>
            <p>4. <span className="text-white font-bold">Dheep</span>: Instant messaging with Room offline synchronization</p>
            <p>5. <span className="text-white font-bold">Retail POS Engine</span>: Thermal receipt printing & barcode scanning</p>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-1 text-xs font-mono text-[#FFDFCF]/90">
            <p className="text-[#94A3B8] font-bold">Career Timeline (5+ Years):</p>
            <p>• 2025 - Present: Lead Full Stack Mobile Architect @ Confidential</p>
            <p>• 2023 - 2025: Senior Mobile Application Developer @ Alize Software Services</p>
            <p>• 2021 - 2023: Android Application Developer @ Mobile Dev Studios</p>
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-1 text-xs font-mono text-[#FFDFCF]/90">
            <p className="text-[#94A3B8] font-bold">Academic Distinction:</p>
            <p>• Master of Computer Applications (MCA) - 8.53 / 10.0 CGPA (First Class with Distinction)</p>
            <p>  St. Joseph&apos;s College of Engineering, Anna University</p>
            <p>• B.Sc. Mathematics (CA) - 8.10 / 10.0 CGPA (Distinction)</p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono text-[#FFDFCF]/90">
            <p className="text-[#94A3B8] font-bold">Get In Touch:</p>
            <p>• Email: <a href={`mailto:${RESUME_DATA.email}`} className="text-[#94A3B8] underline">{RESUME_DATA.email}</a></p>
            <p>• Phone: <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`} className="text-[#94A3B8] underline">{RESUME_DATA.formattedPhone}</a></p>
            <p>• Location: {RESUME_DATA.location}</p>
          </div>
        );
        break;

      case 'sudo hire':
        soundManager.playSuccess();
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
        output = (
          <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono space-y-1.5">
            <p className="text-emerald-400 font-bold text-sm">🎉 RECRUITER FAST-TRACK ACTIVATED!</p>
            <p>Thank you for your interest in hiring Keerthana.</p>
            <p>Direct priority email: <a href={`mailto:${RESUME_DATA.email}?subject=Priority%20Hiring%20Inquiry%20-%20Lead%20Mobile%20Architect`} className="text-white underline font-bold">{RESUME_DATA.email}</a></p>
            <p>Direct mobile: <a href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`} className="text-white underline font-bold">{RESUME_DATA.formattedPhone}</a></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = (
          <p className="text-rose-400 text-xs font-mono">
            zsh: command not found: {cleanCmd}. Type <span className="text-[#94A3B8] font-bold">help</span> for list of commands.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: cmd,
        output
      }
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandList.length > 0) {
        const nextIndex = historyIndex + 1 < commandList.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIndex);
        setInput(commandList[commandList.length - 1 - nextIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandList[commandList.length - 1 - nextIndex] || '');
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <section id="terminal" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white relative overflow-hidden border-b border-slate-900">
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          badgeText="Developer Console"
          badgeVariant="neutral"
          title="Interactive CLI"
          highlightedWord="Terminal"
          headingFont="mono"
          darkTheme={true}
          description="Type commands directly into the developer shell to inspect architecture, skills, and execute priority recruiter fast-track."
        />

        {/* Terminal Frame */}
        <div className="rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl overflow-hidden">
          
          {/* Terminal Titlebar */}
          <div className="px-4 py-3 bg-slate-700 border-b border-slate-600 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500 shadow-xs" />
              <div className="w-3 h-3 rounded-full bg-amber-500 shadow-xs" />
              <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-xs" />
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 font-semibold">
              <TerminalIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span>keerthana@architect-mbp ~ zsh</span>
            </div>

            <div className="w-12" />
          </div>

          {/* Console Log Area */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-5 sm:p-6 min-h-[300px] max-h-[420px] overflow-y-auto font-mono text-xs space-y-4 bg-slate-900 text-slate-100 cursor-text custom-scrollbar"
          >
            {history.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400 font-bold">➜</span>
                  <span className="text-[#94A3B8] font-bold">~</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 text-[#FFDFCF]/90">{item.output}</div>
              </div>
            ))}

            {/* Interactive Prompt Input */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400 font-bold">➜</span>
              <span className="text-[#94A3B8] font-bold">~</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'help' or 'sudo hire'..."
                className="w-full bg-transparent text-white placeholder-[#94A3B8]/40 focus:outline-none font-mono text-xs font-semibold"
              />
            </div>

            <div ref={terminalEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="p-3 bg-slate-800 border-t border-slate-700 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-400 font-semibold">Quick commands:</span>
            {['help', 'skills', 'projects', 'experience', 'education', 'sudo hire'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2.5 py-1 rounded-lg bg-slate-700 border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer font-medium"
              >
                {cmd}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
