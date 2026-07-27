import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react';

interface JobCardProps {
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  index: number;
}

export function JobCard({ title, department, location, experience, type, index }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}
        transition={{ duration: 0.3 }}
        className="group bg-card rounded-2xl border border-border p-6 md:p-8 cursor-pointer transition-colors duration-300 hover:border-accent/30"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-accent bg-accent/8 px-2.5 py-1 rounded-md font-medium">
                {department}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-text-secondary bg-bg-secondary px-2.5 py-1 rounded-md">
                {type}
              </span>
            </div>
            <h3 className="text-lg font-bold text-text mb-3 group-hover:text-accent transition-colors duration-300">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {experience}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                {type}
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark text-white text-sm font-medium hover:bg-accent transition-colors duration-300 whitespace-nowrap cursor-pointer"
          >
            Apply Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
