import { motion } from 'framer-motion';

interface TechIconProps {
  name: string;
  color: string;
  index: number;
}

export function TechIcon({ name, color, index }: TechIconProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      whileHover={{ y: -6, scale: 1.05 }}
      className="group flex flex-col items-center gap-3 cursor-pointer"
    >
      <div
        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 border border-border group-hover:border-transparent group-hover:shadow-lg"
        style={{
          backgroundColor: `${color}08`,
        }}
      >
        <span
          className="text-xl md:text-2xl font-bold transition-colors duration-300"
          style={{ color }}
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <span className="font-mono text-xs text-text-secondary group-hover:text-text transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
}
