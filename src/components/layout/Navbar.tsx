import { useCallback, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Sparkles, UserRound } from 'lucide-react';
import { useAuth } from '../../context/auth-context';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useScrollLock';
import { scrollToSection } from '../../lib/smooth-scroll';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Jobs', href: '#jobs' },
  { label: 'AI Match', href: '#ai-match' },
  { label: 'FAQ', href: '#faq' },
];

const MENU_ID = 'mobile-navigation';

export function Navbar() {
  const { isScrolled, progress } = useScrollProgress();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const closeMenu = useCallback(() => setOpen(false), []);

  useFocusTrap(menuRef, open, closeMenu, toggleRef);
  useScrollLock(open);

  /**
   * Section links previously used bare `href="#services"`, which silently did
   * nothing on /login or /register because those sections only exist on the
   * home page. Off-route clicks now navigate home with the hash, and on-route
   * clicks scroll directly.
   */
  const handleSectionClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      setOpen(false);

      if (pathname === '/') {
        scrollToSection(href);
      } else {
        navigate(`/${href}`);
      }
    },
    [pathname, navigate],
  );

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-2 origin-left z-[60]"
        style={{ scaleX: progress, background: '#8B5CF6' }}
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-2 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-2 bg-white border-b-4 border-black shadow-[0_4px_0_0_#000]' : 'py-4 bg-white/0'
        }`}
      >
        <div className="container-wide">
          <nav className="flex items-center justify-between" aria-label="Main">
            {/* Logo */}
            <a
              href="#home"
              onClick={(event) => handleSectionClick(event, '#home')}
              className="flex items-center gap-3 group"
            >
              <div className="relative border-2 border-black p-1 brutal-shadow group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all" style={{ backgroundColor: '#FFE500' }}>
                <img
                  src="/images/logo.jpeg"
                  alt=""
                  width={32}
                  height={32}
                  decoding="async"
                  className="h-8 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black uppercase tracking-tight text-black">
                  Journify
                </span>
              </div>
            </a>

            {/* Desktop Nav links */}
            <div className={`hidden lg:flex items-center gap-2 ${isScrolled ? '' : 'bg-white rounded-xl border-2 border-black brutal-shadow px-4 py-2'}`}>
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleSectionClick(event, link.href)}
                  className="px-4 py-2 text-sm font-black uppercase text-black hover:bg-accent-cyan border-2 border-transparent hover:border-black transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Action buttons */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                to={user ? '/account' : '/login'}
                className="hidden sm:inline-flex items-center gap-2 px-6 py-3 border-2 border-black bg-white text-black text-sm font-black uppercase brutal-shadow hover:bg-accent-yellow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                {user ? (
                  <>
                    <UserRound aria-hidden="true" className="w-5 h-5" />
                    <span>Account</span>
                  </>
                ) : (
                  'Login'
                )}
              </Link>
              <a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-6 py-3 border-2 border-black bg-accent-cyan text-black text-sm font-black uppercase brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                <MessageCircle aria-hidden="true" className="w-5 h-5" />
                <span>WhatsApp Us</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              {/* Mobile menu trigger */}
              <button
                type="button"
                ref={toggleRef}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls={MENU_ID}
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden w-12 h-12 bg-accent-yellow border-2 border-black flex items-center justify-center text-black brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
              >
                {open ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={MENU_ID}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-accent-pink border-l-8 border-black flex flex-col justify-center items-center lg:hidden px-6 pt-20"
          >
            <div className="w-full max-w-sm flex flex-col items-center gap-6">
              <span className="font-mono text-sm font-black uppercase bg-white border-2 border-black px-4 py-2 text-black brutal-shadow mb-4 flex items-center gap-2">
                <Sparkles aria-hidden="true" className="w-4 h-4" /> Navigation
              </span>

              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleSectionClick(event, link.href)}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="w-full text-center py-4 text-3xl font-black uppercase text-black bg-white rounded-xl border-2 border-black brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="w-full flex gap-4 mt-4"
              >
                <Link
                  to={user ? '/account' : '/login'}
                  onClick={closeMenu}
                  className="flex-1 py-5 bg-white border-2 border-black text-black font-black uppercase text-xl text-center flex items-center justify-center gap-3 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  {user ? (
                    <>
                      <UserRound aria-hidden="true" className="w-6 h-6" />
                      Account
                    </>
                  ) : (
                    'Login'
                  )}
                </Link>
              </motion.div>

              <motion.a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 w-full py-5 bg-accent-cyan border-2 border-black text-black font-black uppercase text-xl text-center flex items-center justify-center gap-3 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                <MessageCircle aria-hidden="true" className="w-6 h-6" />
                Chat Now
                <span className="sr-only">(opens in a new tab)</span>
              </motion.a>

              {/*
                An explicit in-dialog close control: the header toggle sits
                outside the focus trap, so without this a keyboard user who
                does not know about Escape would have no way out.
              */}
              <button
                type="button"
                onClick={closeMenu}
                className="mt-4 w-full py-4 bg-white border-4 border-black text-black font-black uppercase text-lg flex items-center justify-center gap-3 brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer"
              >
                <X aria-hidden="true" className="w-5 h-5" />
                Close menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
