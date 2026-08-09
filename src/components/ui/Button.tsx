
import { type ReactNode } from 'react';
import { Magnetic } from '../animations/Magnetic';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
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
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-bold rounded-lg border-2 border-black brutal-shadow brutal-hover cursor-pointer select-none relative overflow-hidden transition-all duration-200 uppercase tracking-widest';

  const variants: Record<string, string> = {
    primary: 'bg-accent-yellow text-black',
    secondary: 'bg-white text-black',
    accent: 'bg-accent-cyan text-black',
    outline: 'bg-transparent text-black bg-white',
    ghost: 'border-transparent shadow-none bg-transparent hover:bg-black hover:text-white',
  };

  const sizes: Record<string, string> = {
    sm: 'px-5 py-2.5 text-xs gap-2',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-3.5 text-base gap-2.5',
    xl: 'px-10 py-4 text-lg gap-3',
  };

  // Disabled buttons keep their border but drop the shadow-shift affordance, so
  // the control does not look pressable while it is inert.
  const disabledCls = disabled
    ? 'opacity-60 cursor-not-allowed pointer-events-none shadow-none'
    : '';

  const cls = `${base} ${variants[variant] || variants.primary} ${sizes[size]} ${disabledCls} ${className}`;

  const inner = (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-busy={disabled || undefined}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );

  if (href) {
    return (
      <Magnetic strength={0.1}>
        <a href={href} target={target} rel={rel} className="inline-block">
          {inner}
        </a>
      </Magnetic>
    );
  }

  return <Magnetic strength={0.1}>{inner}</Magnetic>;
}
