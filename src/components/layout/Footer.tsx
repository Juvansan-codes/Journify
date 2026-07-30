import { Reveal } from '../animations/Reveal';
import { ArrowUpRight, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Browse Jobs', href: '#jobs' },
  { label: 'Services', href: '#services' },
  { label: 'AI Job Match', href: '#ai-match' },
  { label: 'FAQ', href: '#faq' },
];

const serviceLinks = [
  { label: 'Project Implementation', href: 'https://wa.me/917904203916' },
  { label: 'Conference Paper (IEEE)', href: 'https://wa.me/917904203916' },
  { label: 'Journal Paper (Scopus)', href: 'https://wa.me/917904203916' },
  { label: 'PPT Presentation', href: 'https://wa.me/917904203916' },
  { label: 'Plagiarism Removal', href: 'https://wa.me/917904203916' },
];

const contactItems = [
  { icon: <Mail className="w-4 h-4 text-blue-400" />, label: 'journifyorg@gmail.com', href: 'mailto:journifyorg@gmail.com' },
  { icon: <MapPin className="w-4 h-4 text-cyan-400" />, label: 'Bengaluru, India', href: '#' },
  { icon: <Phone className="w-4 h-4 text-emerald-400" />, label: '+91 79042 03916', href: 'tel:+917904203916' },
];

const socials = ['LinkedIn', 'Twitter', 'Instagram'];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 relative overflow-hidden">
      <div className="container-wide py-20 relative z-10">
        {/* Top Giant Brand Wordmark */}
        <Reveal delay={0}>
          <div className="mb-16 border-b border-slate-800/80 pb-10">
            <h2 className="text-[clamp(2.5rem,10vw,8.5rem)] font-extrabold text-white/[0.04] leading-none tracking-tight select-none">
              JOURNIFY<span className="text-blue-500/20">.</span>
            </h2>
          </div>
        </Reveal>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand & WhatsApp */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo.jpeg"
                alt="Journify"
                className="h-8 w-auto rounded-lg object-contain border border-slate-700"
              />
              <span className="text-base font-extrabold text-white">Journify<span className="text-blue-500">.</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6 max-w-xs">
              India's trusted academic project implementation and IT fresher job matching platform.
            </p>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-md border border-emerald-500/30"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us Now</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-4">Quick Links</p>
            <ul className="space-y-2.5 text-xs">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <p className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-4">Our Services</p>
            <ul className="space-y-2.5 text-xs">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <p className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-4">Contact Us</p>
            <ul className="space-y-3 text-xs">
              {contactItems.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Journify Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="hover:text-slate-300 transition-colors flex items-center gap-1"
              >
                <span>{s}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
