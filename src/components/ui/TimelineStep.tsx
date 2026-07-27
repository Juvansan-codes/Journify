import { motion } from 'framer-motion';

interface TimelineStepProps {
  number: string;
  title: string;
  description: string;
  index: number;
  isLast: boolean;
}

export function TimelineStep({ number, title, description, index, isLast }: TimelineStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="flex flex-col items-center text-center flex-shrink-0 w-44 md:w-52 relative"
    >
      {/* Connecting line */}
      {!isLast && (
        <div className="absolute top-6 left-[calc(50%+28px)] w-[calc(100%-16px)] h-[1px] bg-border hidden md:block" />
      )}

      {/* Number circle */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold mb-5 relative z-10"
      >
        {number}
      </motion.div>

      <h4 className="text-base font-bold text-text mb-2">{title}</h4>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
    </motion.div>
  );
}
