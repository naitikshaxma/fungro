import React from 'react';
import { cn } from '../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'dark' | 'glass-dark' | 'glass-light' | 'glow';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverEffect = true,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-3xl p-6 md:p-8 transition-all duration-300 border';
  
  const variants = {
    default: 'bg-white border-slate-100 shadow-sm text-slate-800',
    dark: 'bg-brand-dark border-slate-800 shadow-xl text-slate-100',
    'glass-dark': 'glass-panel-dark text-slate-100',
    'glass-light': 'glass-panel-light text-slate-800',
    glow: 'bg-slate-900/50 border-brand-primary/20 shadow-glow text-slate-100'
  };

  const hovers = hoverEffect 
    ? 'hover:-translate-y-1 hover:shadow-lg hover:border-brand-primary/30' 
    : '';

  return (
    <div
      className={cn(baseStyles, variants[variant], hovers, className)}
      {...props}
    >
      {children}
    </div>
  );
};
