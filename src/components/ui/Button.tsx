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
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-400 cursor-pointer select-none relative overflow-hidden group';

  const variants: Record<string, string> = {
    primary:
      'bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_4px_24px_rgba(99,102,241,0.3)] hover:shadow-[0_6px_30px_rgba(99,102,241,0.5)] border border-indigo-500/30',
    secondary:
      'bg-slate-800/80 text-slate-100 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 shadow-md',
    emerald:
      'bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_4px_24px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_30px_rgba(16,185,129,0.5)] border border-emerald-500/30',
    outline:
      'border border-white/15 text-slate-200 hover:border-indigo-400 hover:text-indigo-300 bg-slate-900/40 backdrop-blur-md',
    ghost: 'text-slate-400 hover:text-white bg-transparent hover:bg-white/5',
    glow: 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white shadow-[0_0_35px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_rgba(99,102,241,0.7)] border border-indigo-400/30',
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
