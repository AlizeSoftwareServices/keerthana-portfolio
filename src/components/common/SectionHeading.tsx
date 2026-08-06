import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from './Badge';

export type HeadingFontType =
  | 'syne'
  | 'fraunces'
  | 'space'
  | 'cinzel'
  | 'sora'
  | 'outfit'
  | 'jakarta'
  | 'mono'
  | 'display';

interface SectionHeadingProps {
  badgeText?: string;
  badgeVariant?: 'primary' | 'peach' | 'burgundy' | 'wine' | 'emerald' | 'amber' | 'neutral' | 'dark';
  title: string;
  highlightedWord?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  headingFont?: HeadingFontType;
  highlightStyle?: 'gradient' | 'italic' | 'glow' | 'underline';
  darkTheme?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badgeText,
  badgeVariant = 'primary',
  title,
  highlightedWord,
  description,
  align = 'center',
  className = '',
  headingFont = 'display',
  highlightStyle = 'gradient',
  darkTheme = false,
}) => {
  const isCenter = align === 'center';

  // Map font styles
  const fontClasses: Record<HeadingFontType, string> = {
    syne: 'font-display font-black tracking-tight',
    fraunces: 'font-display font-bold tracking-normal',
    space: 'font-sans font-bold tracking-tight',
    cinzel: 'font-display font-bold tracking-wide',
    sora: 'font-sans font-extrabold tracking-tight',
    outfit: 'font-outfit font-black tracking-tight',
    jakarta: 'font-sans font-extrabold tracking-tight',
    mono: 'font-mono font-bold tracking-tight',
    display: 'font-display font-black tracking-tight',
  };

  const getHighlightClass = () => {
    switch (highlightStyle) {
      case 'italic':
        return darkTheme
          ? 'font-display italic font-normal bg-gradient-to-r from-[#94A3B8] via-[#FFDFCF] to-white bg-clip-text text-transparent px-1'
          : 'font-display italic font-normal bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#B05937] bg-clip-text text-transparent px-1';
      case 'glow':
        return darkTheme
          ? 'bg-gradient-to-r from-[#94A3B8] to-white bg-clip-text text-transparent drop-shadow-sm'
          : 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent drop-shadow-sm';
      case 'underline':
        return darkTheme
          ? 'bg-gradient-to-r from-[#94A3B8] to-white bg-clip-text text-transparent border-b-2 border-[#94A3B8] pb-0.5'
          : 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent border-b-2 border-[#2563EB] pb-0.5';
      case 'gradient':
      default:
        return darkTheme
          ? 'bg-gradient-to-r from-[#94A3B8] via-[#FFDFCF] to-white bg-clip-text text-transparent'
          : 'bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#B05937] bg-clip-text text-transparent';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 sm:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}
    >
      {badgeText && (
        <div className={`mb-3.5 ${isCenter ? 'flex justify-center' : ''}`}>
          <Badge variant={darkTheme ? 'burgundy' : badgeVariant}>{badgeText}</Badge>
        </div>
      )}

      <h2 className={`text-3xl sm:text-4xl lg:text-5xl ${darkTheme ? 'text-[#FFFFFF]' : 'text-[#0F172A]'} leading-[1.18] ${fontClasses[headingFont]}`}>
        {title}{' '}
        {highlightedWord && (
          <span className={getHighlightClass()}>
            {highlightedWord}
          </span>
        )}
      </h2>

      {description && (
        <p className={`mt-4 text-sm sm:text-base ${darkTheme ? 'text-[#FFDFCF]/90' : 'text-[#5A1223]/80'} leading-relaxed max-w-2xl mx-auto font-sans font-normal`}>
          {description}
        </p>
      )}
    </motion.div>
  );
};
