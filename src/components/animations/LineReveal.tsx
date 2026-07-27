import { motion } from 'framer-motion';

interface LineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function LineReveal({ children, delay = 0, className = '' }: LineRevealProps) {
  return (
    <span className={`mask-line ${className}`}>
      <motion.span
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}
