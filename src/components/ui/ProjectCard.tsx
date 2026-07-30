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
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-5">
        <motion.div
          className="absolute inset-0"
          style={{ background: gradient }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Floating mock elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 h-1/2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
            <div className="w-1/3 h-2 rounded-full bg-white/30 mb-3" />
            <div className="w-2/3 h-2 rounded-full bg-white/20 mb-2" />
            <div className="w-1/2 h-2 rounded-full bg-white/15" />
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-end p-6">
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
          >
            <span className="inline-flex items-center gap-1.5 text-white text-sm font-medium bg-white/20 backdrop-blur-md rounded-full px-4 py-2">
              View Case Study
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.div>
        </div>
      </div>
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-accent mb-2 block">
          {category}
        </span>
        <h3 className="text-xl font-bold text-text mb-1.5 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-text-secondary text-sm">{description}</p>
      </div>
    </motion.div>
  );
}
