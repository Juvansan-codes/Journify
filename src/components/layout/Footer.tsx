import { Reveal } from '../animations/Reveal';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Browse Jobs', href: '#jobs' },
  { label: 'Services', href: '#services' },
  { label: 'AI Job Match', href: '#ai-match' },
];

const serviceLinks = [
  { label: 'Implementation', href: 'https://wa.me/917904203916' },
  { label: 'Conference Paper', href: 'https://wa.me/917904203916' },
  { label: 'Journal Paper', href: 'https://wa.me/917904203916' },
  { label: 'PPT Presentation', href: 'https://wa.me/917904203916' },
  { label: 'Plagiarism Removal', href: 'https://wa.me/917904203916' },
];

const contact = [
  { label: '📧 journifyorg@gmail.com', href: 'mailto:journifyorg@gmail.com' },
  { label: '📍 Bengaluru, India', href: '#' },
  { label: '📞 +91 79042 03916', href: 'tel:+917904203916' },
];

const socials = ['LinkedIn', 'Twitter', 'Instagram'];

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
          {/* Brand & WhatsApp */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo.jpeg"
                alt="Journify"
                className="h-8 w-auto rounded-md object-contain"
              />
              <span className="text-sm font-semibold text-white">Journify.</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-8 max-w-[240px]">
              India's platform for IT freshers and academic research services. Start your journey today.
            </p>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 text-white text-xs font-semibold hover:bg-green-500 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <p className="label-mono-muted mb-5 text-white/30">Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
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

          {/* Our Services */}
          <div>
            <p className="label-mono-muted mb-5 text-white/30">Our Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-mono-muted mb-5 text-white/30">Contact Us</p>
            <ul className="space-y-3">
              {contact.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="divider-light mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Journify. All rights reserved.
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
