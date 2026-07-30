import { Reveal } from '../animations/Reveal';
import { ArrowUpRight } from 'lucide-react';

const cols = {
  Navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Jobs', href: '#jobs' },
    { label: 'AI Match', href: '#ai-match' },
    { label: 'Projects', href: '#projects' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Careers', href: '#jobs' },
    { label: 'Blog', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

const socials = ['GitHub', 'LinkedIn', 'Twitter'];

export function Footer() {
  return (
    <footer className="bg-black text-white/60 relative noise">
      <div className="container-wide py-24 md:py-32 relative z-10">
        {/* Giant wordmark */}
        <Reveal delay={0}>
          <div className="mb-20">
            <h2 className="text-[clamp(3rem,12vw,10rem)] font-black text-white/[0.04] leading-[0.85] tracking-tighter select-none">
              JOURNIFY
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          {/* Brand & newsletter */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo.jpeg"
                alt="Journify Technologies"
                className="h-8 w-auto rounded-md object-contain"
              />
              <span className="text-sm font-semibold text-white">Journify</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-8 max-w-[240px]">
              AI-first software company building the future of digital experiences.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-accent/50 transition-colors"
              />
              <button className="px-5 py-2.5 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer">
                Join
              </button>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <p className="label-mono-muted mb-5 text-white/30">{title}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="divider-light mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Journify Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-white/30 hover:text-accent transition-colors duration-300 flex items-center gap-1"
              >
                {s}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
