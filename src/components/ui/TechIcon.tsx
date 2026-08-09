import { motion } from 'framer-motion';

interface TechIconProps {
  name: string;
  index: number;
}

export function TechIcon({ name, index }: TechIconProps) {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];
  const bgColor = bgColors[index % bgColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
      }}
      whileHover={{ y: -6, scale: 1.05 }}
      className="group flex flex-col items-center gap-4 cursor-pointer"
    >
      <div
        className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-xl border-2 border-black brutal-shadow ${bgColor} transition-transform group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none`}
      >
        <span className="text-3xl md:text-4xl font-black text-black uppercase">
          {name.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <span className="font-mono text-sm font-black text-black uppercase bg-white border-2 border-black px-3 py-1 group-hover:bg-black group-hover:text-white transition-colors">
        {name}
      </span>
    </motion.div>
  );
}
