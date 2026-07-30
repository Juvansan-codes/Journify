import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  index: number;
}

export function TestimonialCard({ quote, name, role, company, initials, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="glass rounded-2xl p-8 md:p-10 min-w-[320px] md:min-w-[400px] flex-shrink-0 relative"
    >
      <Quote className="w-8 h-8 text-accent/20 mb-6" />
      <p className="text-text text-[15px] md:text-base leading-relaxed mb-8">
        "{quote}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white text-sm font-bold">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-text text-sm">{name}</p>
          <p className="text-text-secondary text-xs">
            {role}, {company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
