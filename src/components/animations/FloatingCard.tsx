import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { type ReactNode, useRef } from 'react';

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  delay?: number;
}

export function FloatingCard({
  children,
  className = '',
  intensity = 10,
  delay = 0,
}: FloatingCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const config = { stiffness: 100, damping: 25, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), config);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), config);

  function handleMouse(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
