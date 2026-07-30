import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Jobs', href: '#jobs' },
  { label: 'AI Match', href: '#ai-match' },
];

export function Navbar() {
  const { isScrolled, progress } = useScrollProgress();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? 'bg-cream/80 backdrop-blur-2xl border-b border-white/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="container-wide">
          <nav className="flex items-center justify-between h-18 md:h-22">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src="/images/logo.jpeg"
                alt="Journify"
                className="h-9 w-auto rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <span className="text-[15px] font-semibold text-ink tracking-tight hidden sm:inline">
                Journify.
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-2">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-5 py-2 text-[13px] font-medium text-muted hover:text-ink transition-colors duration-400 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-5 right-5 h-px bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </a>
              ))}
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 text-[13px] font-medium rounded-full bg-green-600 text-white hover:bg-green-500 transition-colors duration-500"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>

              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-ink cursor-pointer"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-cream/98 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(2rem,8vw,4rem)] font-bold text-ink py-2 hover:text-accent transition-colors duration-300"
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
              transition={{ delay: 0.35 }}
              className="mt-10 px-10 py-4 rounded-full bg-green-600 text-white text-lg font-medium inline-flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
