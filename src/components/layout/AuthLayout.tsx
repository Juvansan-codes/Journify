import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen pt-28 pb-12 flex flex-col items-center justify-center bg-white relative overflow-hidden">
      {/* Brutalist Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-100 pointer-events-none z-0"
        style={{
          backgroundImage:
            'linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)',
          backgroundSize: '100px 100px',
        }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md z-10 px-4"
      >
        <div className="bg-white p-8 rounded-xl border-2 border-black brutal-shadow relative">
          {/* Close Button / Accent decoration */}
          <Link 
            to="/"
            className="absolute top-0 right-0 w-16 h-16 bg-accent-yellow border-l-4 border-b-4 border-black flex items-center justify-center hover:bg-accent-pink transition-colors cursor-pointer group z-20"
            aria-label="Close"
          >
            <X className="w-8 h-8 text-black group-hover:scale-110 transition-transform" />
          </Link>
          
          <div className="mb-8 relative z-10">
            <h1 className="heading-md uppercase mb-2">{title}</h1>
            {subtitle && (
              <p className="text-sm font-bold text-black bg-accent-pink px-2 py-1 inline-block border-2 border-black">
                {subtitle}
              </p>
            )}
          </div>

          {children}
        </div>
      </motion.div>
    </div>
  );
}
