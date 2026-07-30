import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Jobs', href: '#jobs' },
  { label: 'AI Match', href: '#ai-match' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const { isScrolled, progress } = useScrollProgress();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="container-wide">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/images/logo.jpeg"
                  alt="Journify"
                  className="h-9 w-auto rounded-xl object-contain border border-white/10 shadow-md group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight text-white flex items-center gap-1">
                  Journify<span className="text-indigo-400">.</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase -mt-1 hidden sm:block">
                  Academic & Tech
                </span>
              </div>
            </a>

            {/* Desktop Nav links */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-indigo-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                </a>
              ))}
            </div>

            {/* Right Action buttons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-full bg-emerald-600/90 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 border border-emerald-400/30 group"
              >
                <MessageCircle className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
                <span>WhatsApp Us</span>
              </a>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden w-10 h-10 rounded-full bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {open ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden px-6"
          >
            <div className="w-full max-w-sm flex flex-col items-center gap-4">
              <span className="label-mono text-xs text-indigo-400 mb-4 inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" /> Navigation
              </span>
              
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="w-full text-center py-3 text-xl font-bold text-slate-200 hover:text-indigo-400 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/10"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 w-full py-4 rounded-2xl bg-emerald-600 text-white font-bold text-center inline-flex items-center justify-center gap-3 shadow-lg shadow-emerald-900/40 border border-emerald-400/30"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
