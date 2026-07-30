import { motion } from 'framer-motion';
import { Shield, Lock, FileKey2, ServerCrash } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/animations/Reveal';

export function SecurityTrust() {
  const features = [
    {
      icon: <Lock className="w-8 h-8 text-black" />,
      title: 'End-to-End Encryption',
      desc: 'All user data and project files are encrypted at rest using AES-256 standard.',
      color: 'bg-accent-yellow',
    },
    {
      icon: <Shield className="w-8 h-8 text-black" />,
      title: 'Enterprise-Grade 2FA',
      desc: 'Mandatory Multi-Factor Authentication for all project submissions and downloads.',
      color: 'bg-accent-cyan',
    },
    {
      icon: <FileKey2 className="w-8 h-8 text-black" />,
      title: 'Turnitin / Plagiarism Safe',
      desc: 'Automated code and document scanning to guarantee 100% original work.',
      color: 'bg-accent-pink',
    },
    {
      icon: <ServerCrash className="w-8 h-8 text-black" />,
      title: 'DDoS Protection',
      desc: '99.9% uptime guarantee with advanced traffic filtering and bot mitigation.',
      color: 'bg-white',
    },
  ];

  return (
    <section className="py-20 bg-white border-b-8 border-black relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px',
        }}
      />
      <div className="absolute inset-0 bg-white/90" />

      <div className="container-narrow relative z-10">
        <SectionHeading
          title="Bank-Grade Security."
          subtitle="CYBERSECURITY FIRST"
          align="center"
        />

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className={`p-8 border-4 border-black brutal-shadow-sm ${feature.color} hover:-translate-y-2 hover:shadow-[8px_8px_0_0_#000] transition-all duration-300`}>
                <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center mb-6 brutal-shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black uppercase text-black mb-3">
                  {feature.title}
                </h3>
                <p className="font-bold text-black/80">
                  {feature.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.5}>
          <div className="mt-12 bg-black text-white p-6 border-4 border-black text-center brutal-shadow">
            <p className="font-mono font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              All Systems Operational & Secured
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
