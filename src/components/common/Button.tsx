import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { soundManager } from '../../utils/audio';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow' | 'peach';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  sound?: boolean;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  className,
  sound = true,
  onClick,
  onMouseEnter,
  ...props
}, ref) => {

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (sound) soundManager.playHover();
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (sound) soundManager.playClick();
    if (onClick) onClick(e);
  };

  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs rounded-lg gap-1.5 font-medium',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2 font-semibold',
    lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5 font-bold tracking-tight'
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#3B82F6] text-[#FFDFCF] shadow-md shadow-[#2563EB]/25 hover:shadow-lg hover:shadow-[#2563EB]/35 hover:brightness-110 border border-[#3B82F6]/40',
    peach: 'bg-[#94A3B8] text-[#5A1223] font-bold shadow-md shadow-[#94A3B8]/30 hover:bg-[#FFD5C0] hover:shadow-lg border border-[#64748B]',
    glow: 'relative bg-white text-[#2563EB] border border-[#94A3B8] shadow-sm hover:border-[#2563EB] hover:shadow-glow-burgundy transition-all',
    secondary: 'bg-[#F1F5F9] text-[#2563EB] border border-[#FFDFCF] hover:bg-[#FFDFCF] hover:text-[#5A1223]',
    outline: 'bg-white text-[#2563EB] border border-[#2563EB]/25 hover:border-[#2563EB] hover:bg-[#F8FAFC] shadow-xs',
    ghost: 'bg-transparent text-slate-700 hover:text-[#2563EB] hover:bg-[#F1F5F9]'
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={handleMouseEnter as React.MouseEventHandler<HTMLButtonElement>}
      onClick={handleClick as React.MouseEventHandler<HTMLButtonElement>}
      className={cn(
        'inline-flex items-center justify-center transition-all duration-200 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        sizeStyles[size],
        variantStyles[variant] || variantStyles.primary,
        className
      )}
      {...(props as Record<string, unknown>)}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </motion.button>
  );
});

Button.displayName = 'Button';
