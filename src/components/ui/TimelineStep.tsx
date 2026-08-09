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
      }}
      className="flex flex-col items-center text-center flex-shrink-0 w-56 md:w-64 relative group"
    >
      {/* Connecting line */}
      {!isLast && (
        <div className="absolute top-8 left-[calc(50%+32px)] w-[calc(100%-16px)] h-2 bg-black hidden md:block" />
      )}

      {/* Number box */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-16 h-16 bg-accent-pink text-black rounded-xl border-2 border-black brutal-shadow flex items-center justify-center text-xl font-black mb-6 relative z-10"
      >
        {number}
      </motion.div>

      <h4 className="text-xl font-black text-black mb-3 uppercase">{title}</h4>
      <p className="text-black font-bold text-sm leading-relaxed border-t-4 border-black pt-3">{description}</p>
    </motion.div>
  );
}
