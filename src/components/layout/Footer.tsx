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
  { icon: <Mail className="w-5 h-5" />, label: 'journifyorg@gmail.com', href: 'mailto:journifyorg@gmail.com' },
  { icon: <MapPin className="w-5 h-5" />, label: 'Bengaluru, India', href: '#' },
  { icon: <Phone className="w-5 h-5" />, label: '+91 79042 03916', href: 'tel:+917904203916' },
];

const socials = ['LinkedIn', 'Twitter', 'Instagram'];

export function Footer() {
  return (
    <footer className="bg-black text-white border-t-8 border-black relative overflow-hidden">
      <div className="container-wide py-20 relative z-10">
        {/* Top Giant Brand Wordmark */}
        <Reveal delay={0}>
          <div className="mb-16 border-b-4 border-white pb-10">
            <h2 className="text-[clamp(3rem,12vw,10rem)] font-black text-white leading-none tracking-tighter uppercase select-none">
              JOURNIFY<span className="text-accent-pink">.</span>
            </h2>
          </div>
        </Reveal>

        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & WhatsApp */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-1 border-4 border-white" style={{ backgroundColor: '#FFE500' }}>
                <img
                  src="/images/logo.jpeg"
                  alt="Journify"
                  className="h-10 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <span className="text-2xl font-black uppercase text-white">Journify<span className="text-accent-yellow">.</span></span>
            </div>
            <p className="text-lg font-bold text-white mb-8 border-l-4 border-accent-cyan pl-4 uppercase">
              India's trusted academic project implementation & IT fresher job matching platform.
            </p>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-4 border-white bg-accent-pink text-black text-sm font-black uppercase hover:-translate-y-1 hover:translate-x-1 hover:shadow-[4px_4px_0_0_#FFF] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Us Now</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xl font-black text-accent-yellow uppercase mb-6 inline-block border-b-4 border-accent-yellow">Quick Links</p>
            <ul className="space-y-4 text-base font-bold uppercase">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-accent-cyan hover:pl-2 transition-all block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <p className="text-xl font-black text-accent-cyan uppercase mb-6 inline-block border-b-4 border-accent-cyan">Our Services</p>
            <ul className="space-y-4 text-base font-bold uppercase">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent-pink hover:pl-2 transition-all flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <p className="text-xl font-black text-accent-pink uppercase mb-6 inline-block border-b-4 border-accent-pink">Contact Us</p>
            <ul className="space-y-6 text-base font-bold uppercase">
              {contactItems.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="flex items-center gap-4 hover:text-accent-yellow transition-colors group"
                  >
                    <span className="p-2 border-2 border-white bg-black group-hover:bg-accent-yellow group-hover:text-black transition-colors">{item.icon}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-4 border-white flex flex-col sm:flex-row items-center justify-between gap-6 text-sm font-bold uppercase">
          <p>© {new Date().getFullYear()} Journify Technologies.</p>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className="hover:text-accent-yellow transition-colors border-b-2 border-transparent hover:border-accent-yellow"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
