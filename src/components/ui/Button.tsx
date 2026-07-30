import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { Magnetic } from '../animations/Magnetic';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'emerald' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  target,
  rel,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 cursor-pointer select-none relative overflow-hidden group';

  const variants: Record<string, string> = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_16px_rgba(37,99,235,0.25)] hover:shadow-[0_6px_22px_rgba(37,99,235,0.35)] border border-blue-500/20',
    secondary:
      'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200/80 shadow-sm',
    emerald:
      'bg-emerald-600 text-white hover:bg-emerald-700 shadow-[0_4px_16px_rgba(16,185,129,0.25)] hover:shadow-[0_6px_22px_rgba(16,185,129,0.35)] border border-emerald-500/20',
    outline:
      'border border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-600 bg-white/80 backdrop-blur-md shadow-sm',
    ghost: 'text-slate-600 hover:text-slate-900 bg-transparent hover:bg-slate-100',
    glow: 'bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 text-white shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_30px_rgba(37,99,235,0.45)] border border-blue-400/30',
  };

  const sizes: Record<string, string> = {
    sm: 'px-5 py-2.5 text-xs gap-2',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-3.5 text-sm gap-2.5',
    xl: 'px-10 py-4 text-base gap-3',
  };

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const inner = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={cls}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <Magnetic strength={0.15}>
        <a href={href} target={target} rel={rel} className="inline-block">
          {inner}
        </a>
      </Magnetic>
    );
  }

  return <Magnetic strength={0.15}>{inner}</Magnetic>;
}
