import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface RadarDataPoint {
  label: string;
  value: number; // 0 to 100
  category: string;
}

const RADAR_POINTS: RadarDataPoint[] = [
  { label: 'React Native', value: 95, category: 'Mobile' },
  { label: 'Android Java/Kotlin', value: 92, category: 'Mobile' },
  { label: 'Agora RTC Streaming', value: 96, category: 'Real-Time' },
  { label: 'Socket.IO / WebSockets', value: 94, category: 'Real-Time' },
  { label: 'Node.js & Express', value: 88, category: 'Backend' },
  { label: 'MongoDB & Cloud DB', value: 90, category: 'Database' },
  { label: 'Room & SQLite Cache', value: 92, category: 'Database' },
  { label: 'Performance & JSI', value: 90, category: 'Mobile' },
];

export const SkillRadarVisualizer: React.FC = () => {
  const [activePoint, setActivePoint] = useState<RadarDataPoint | null>(null);

  const size = 380;
  const center = size / 2;
  const radius = size * 0.38;
  const totalPoints = RADAR_POINTS.length;
  const angleStep = (Math.PI * 2) / totalPoints;

  // Calculate polygon coordinate points
  const points = RADAR_POINTS.map((pt, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (pt.value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y, ...pt };
  });

  const polygonPath = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
      <div className="text-center mb-4">
        <h4 className="text-base font-semibold text-slate-900">
          Competency Radar
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          Hover over nodes to inspect scores
        </p>
      </div>

      <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full overflow-visible"
        >
          {/* Radar background web circles */}
          {[0.25, 0.5, 0.75, 1.0].map((level, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius * level}
              fill="none"
              stroke="#2563EB"
              strokeDasharray={level === 1 ? 'none' : '4 4'}
              strokeWidth={level === 1 ? '1.5' : '1'}
            />
          ))}

          {/* Radial Spokes */}
          {RADAR_POINTS.map((_, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            );
          })}

          {/* Gradient Polygon Area in Peach/Burgundy */}
          <defs>
            <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          <polygon
            points={polygonPath}
            fill="url(#radarGradient)"
            stroke="#94A3B8"
            strokeWidth="2.5"
            className="filter drop-shadow-sm transition-all duration-300"
          />

          {/* Interactive Node Circles */}
          {points.map((p, i) => {
            const isHovered = activePoint?.label === p.label;
            return (
              <g key={i}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? 7 : 4.5}
                  className="fill-[#94A3B8] stroke-[#2563EB] stroke-2 cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setActivePoint(p)}
                  onMouseLeave={() => setActivePoint(null)}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {activePoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-3 px-3.5 py-1.5 rounded-xl bg-[#020617] border border-[#94A3B8] shadow-lg text-center pointer-events-none"
          >
            <span className="text-xs font-bold text-white block">
              {activePoint.label}
            </span>
            <span className="text-xs font-mono font-bold text-[#94A3B8]">
              {activePoint.value}% • {activePoint.category}
            </span>
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-3 text-[11px] font-mono text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#94A3B8]" />
          Production Core
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
          Infrastructure
        </span>
      </div>
    </div>
  );
};
