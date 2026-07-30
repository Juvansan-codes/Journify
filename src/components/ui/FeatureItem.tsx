import { motion } from 'framer-motion';
import {
  Zap,
  Layers,
  Shield,
  Brain,
  HeadphonesIcon,
  Code2,
} from 'lucide-react';

interface FeatureItemProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

const featureIconMap: Record<string, React.ReactNode> = {
  zap: <Zap className="w-6 h-6" />,
  layers: <Layers className="w-6 h-6" />,
  shield: <Shield className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
  headphones: <HeadphonesIcon className="w-6 h-6" />,
  code: <Code2 className="w-6 h-6" />,
};

export function FeatureItem({ icon, title, description, index }: FeatureItemProps) {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];
  const bgColor = bgColors[index % bgColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="flex items-start gap-5 group"
    >
      <div className={`w-14 h-14 ${bgColor} border-4 border-black flex items-center justify-center text-black flex-shrink-0 brutal-shadow group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all duration-300`}>
        {featureIconMap[icon] || <Zap className="w-6 h-6" />}
      </div>
      <div>
        <h4 className="text-xl font-black text-black mb-2 uppercase">{title}</h4>
        <p className="text-black font-bold text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
