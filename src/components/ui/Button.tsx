import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { Magnetic } from '../animations/Magnetic';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-medium rounded-full transition-all duration-500 cursor-pointer select-none relative overflow-hidden group';

  const variants: Record<string, string> = {
    primary: 'bg-ink text-cream hover:bg-accent',
    secondary: 'bg-accent text-white hover:bg-accent-hover',
    outline: 'border border-ink/15 text-ink hover:border-accent hover:text-accent bg-transparent',
    ghost: 'text-muted hover:text-ink bg-transparent',
    glow: 'bg-accent text-white shadow-[0_0_40px_rgba(168,85,247,0.35)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)]',
  };

  const sizes: Record<string, string> = {
    sm: 'px-5 py-2 text-[13px] gap-2',
    md: 'px-7 py-3 text-[14px] gap-2',
    lg: 'px-9 py-4 text-[15px] gap-2.5',
    xl: 'px-12 py-5 text-base gap-3',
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
      {/* Hover sweep */}
      <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full" />
      <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <Magnetic strength={0.15}>
        <a href={href}>{inner}</a>
      </Magnetic>
    );
  }

  return <Magnetic strength={0.15}>{inner}</Magnetic>;
}
