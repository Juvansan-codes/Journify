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
  const bgColors = ['bg-white', 'bg-accent-yellow', 'bg-accent-pink', 'bg-accent-cyan'];
  const bgColor = bgColors[index % bgColors.length];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className={`${bgColor} rounded-xl border-2 border-black brutal-shadow p-8 md:p-10 min-w-[320px] md:min-w-[400px] flex-shrink-0 relative group brutal-hover`}
    >
      <div className="absolute -top-6 -left-6 bg-black text-white p-3 rounded-xl border-2 border-black brutal-shadow z-10">
        <Quote className="w-8 h-8" />
      </div>
      
      <p className="text-black font-bold text-lg md:text-xl leading-relaxed mb-8 pt-4 uppercase">
        "{quote}"
      </p>
      
      <div className="flex items-center gap-4 border-t-4 border-black pt-6">
        <div className="w-14 h-14 bg-black flex items-center justify-center text-white text-xl font-black brutal-shadow">
          {initials}
        </div>
        <div>
          <p className="font-black text-black text-lg uppercase">{name}</p>
          <p className="text-black font-bold text-sm uppercase tracking-wide">
            {role} @ {company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
