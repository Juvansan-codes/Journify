import { motion, type Variants } from 'framer-motion';
import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
  scale?: boolean;
}

const getVariants = (direction: string, distance: number, scale: boolean): Variants => {
  const hidden: Record<string, number> = { opacity: 0 };
  const visible: Record<string, number> = { opacity: 1 };

  if (scale) {
    hidden.scale = 0.95;
    visible.scale = 1;
  }

  switch (direction) {
    case 'up':    hidden.y = distance; visible.y = 0; break;
    case 'down':  hidden.y = -distance; visible.y = 0; break;
    case 'left':  hidden.x = distance; visible.x = 0; break;
    case 'right': hidden.x = -distance; visible.x = 0; break;
  }

  return { hidden, visible };
};

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 60,
  className = '',
  once = true,
  scale = false,
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-100px' }}
      variants={getVariants(direction, distance, scale)}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
