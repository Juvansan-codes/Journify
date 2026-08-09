import { MotionConfig } from 'framer-motion';
import { type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Applies the reduced-motion preference to every Framer Motion animation in
 * the tree at once.
 *
 * `reducedMotion="user"` disables transform and layout animations — the ones
 * that cause motion sickness — while allowing opacity fades through, so the
 * site still reads as designed instead of snapping into place. Individual
 * components need no changes; roughly 40 animated elements are covered by
 * this one provider.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <MotionConfig
      reducedMotion="user"
      transition={prefersReducedMotion ? { duration: 0.01 } : undefined}
    >
      {children}
    </MotionConfig>
  );
}
