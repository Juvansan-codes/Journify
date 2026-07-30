import { motion } from 'framer-motion';
import { ArrowUpRight, Brain, Globe, Smartphone, Cloud, Palette, Building2 } from 'lucide-react';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain className="w-6 h-6" />,
  globe: <Globe className="w-6 h-6" />,
  smartphone: <Smartphone className="w-6 h-6" />,
  cloud: <Cloud className="w-6 h-6" />,
  palette: <Palette className="w-6 h-6" />,
  building: <Building2 className="w-6 h-6" />,
};

export function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="group relative bg-card rounded-2xl border border-border p-8 md:p-10 cursor-pointer transition-colors duration-300 hover:border-accent/40 h-full"
      >
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-accent/8 flex items-center justify-center text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
            {iconMap[icon] || <Globe className="w-6 h-6" />}
          </div>
          <motion.div
            className="text-text-secondary group-hover:text-accent transition-colors duration-300"
            whileHover={{ x: 3, y: -3 }}
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>

        <h3 className="text-xl font-bold text-text mb-3 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-text-secondary text-[15px] leading-relaxed">
          {description}
        </p>

        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}
