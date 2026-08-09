import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  gradient: string;
  index: number;
}

export function ProjectCard({ title, category, description, gradient, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      className="group cursor-pointer brutal-card brutal-hover p-4"
    >
      <div className="relative overflow-hidden border-2 border-black aspect-[4/3] mb-5 bg-white">
        <motion.div
          className="absolute inset-0"
          style={{ background: gradient }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        {/* Harsh dots overlay */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: 'radial-gradient(#000 2px, transparent 2px)',
            backgroundSize: '16px 16px',
          }}
        />
        {/* Floating brutal blocks */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 h-1/2 bg-white rounded-xl border-2 border-black brutal-shadow p-4">
            <div className="w-1/3 h-3 bg-black mb-4" />
            <div className="w-2/3 h-3 bg-black mb-3" />
            <div className="w-1/2 h-3 bg-black" />
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-2 text-black text-sm font-black uppercase bg-accent-yellow border-2 border-black px-6 py-3 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
            View Case Study
            <ArrowUpRight className="w-5 h-5" />
          </span>
        </div>
      </div>
      <div>
        <span className="font-mono text-xs font-black uppercase tracking-widest text-black bg-accent-cyan border-2 border-black px-2 py-1 mb-3 inline-block">
          {category}
        </span>
        <h3 className="text-2xl font-black text-black mb-2 uppercase group-hover:text-accent-pink transition-colors">
          {title}
        </h3>
        <p className="text-black font-bold text-sm leading-relaxed border-t-4 border-black pt-3">{description}</p>
      </div>
    </motion.div>
  );
}
