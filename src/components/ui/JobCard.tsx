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
      }}
    >
      <div className="group bg-white rounded-xl border-2 border-black brutal-shadow p-6 md:p-8 transition-transform hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#000]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs uppercase font-black text-black bg-accent-yellow border-2 border-black px-3 py-1">
                {department}
              </span>
              <span className="font-mono text-xs uppercase font-black text-black bg-accent-cyan border-2 border-black px-3 py-1">
                {type}
              </span>
            </div>
            <h3 className="text-xl font-black text-black mb-4 uppercase tracking-tight group-hover:text-accent-pink transition-colors">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-black uppercase tracking-wide">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {location}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {experience}
              </span>
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {type}
              </span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border-2 border-black bg-accent-pink text-black text-sm font-black uppercase brutal-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer whitespace-nowrap">
            Apply Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
