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
  zap: <Zap className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  shield: <Shield className="w-5 h-5" />,
  brain: <Brain className="w-5 h-5" />,
  headphones: <HeadphonesIcon className="w-5 h-5" />,
  code: <Code2 className="w-5 h-5" />,
};

export function FeatureItem({ icon, title, description, index }: FeatureItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="flex items-start gap-5 group"
    >
      <div className="w-10 h-10 rounded-xl bg-accent/8 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
        {featureIconMap[icon] || <Zap className="w-5 h-5" />}
      </div>
      <div>
        <h4 className="text-base font-bold text-text mb-1.5">{title}</h4>
        <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
