import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'peach' | 'burgundy' | 'wine' | 'emerald' | 'amber' | 'neutral' | 'dark';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className,
}) => {
  const variantStyles = {
    primary: 'bg-[#F1F5F9] text-[#2563EB] border-[#94A3B8] shadow-xs',
    peach: 'bg-[#FFECE2] text-[#B05937] border-[#94A3B8] shadow-xs',
    burgundy: 'bg-[#2563EB] text-[#94A3B8] border-[#3B82F6] shadow-xs',
    wine: 'bg-[#FDF2F4] text-[#2563EB] border-[#F7C4CD] shadow-xs',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/80 shadow-xs',
    amber: 'bg-amber-50 text-amber-900 border-amber-200/80 shadow-xs',
    neutral: 'bg-slate-100 text-slate-800 border-slate-200/80 shadow-xs',
    dark: 'bg-[#0F172A] text-[#FFDFCF] border-[#5A1223] shadow-xs',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 font-mono font-semibold rounded-md gap-1',
    md: 'text-xs px-3 py-1 font-mono font-semibold rounded-full gap-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center border transition-colors select-none font-medium',
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
