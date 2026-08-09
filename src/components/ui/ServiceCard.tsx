import { motion } from 'framer-motion';
import { ArrowUpRight, Brain, Globe, Smartphone, Cloud, Palette, Building2 } from 'lucide-react';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain className="w-8 h-8" />,
  globe: <Globe className="w-8 h-8" />,
  smartphone: <Smartphone className="w-8 h-8" />,
  cloud: <Cloud className="w-8 h-8" />,
  palette: <Palette className="w-8 h-8" />,
  building: <Building2 className="w-8 h-8" />,
};

export function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];
  const bgColor = bgColors[index % bgColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="h-full"
    >
      <div className={`group relative brutal-card brutal-hover p-8 md:p-10 cursor-pointer h-full ${bgColor} flex flex-col`}>
        <div className="flex items-start justify-between mb-8">
          <div className="w-16 h-16 bg-white rounded-xl border-2 border-black brutal-shadow flex items-center justify-center text-black">
            {iconMap[icon] || <Globe className="w-8 h-8" />}
          </div>
          <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-xl border-2 border-black brutal-shadow group-hover:bg-white group-hover:text-black transition-colors">
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>

        <h3 className="text-2xl font-black text-black mb-4 uppercase">
          {title}
        </h3>
        <p className="text-black font-bold text-base leading-relaxed border-t-4 border-black pt-4 mt-auto">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
