import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { ShieldCheck, Clock, Headphones, FileCheck, GraduationCap, UserCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <FileCheck className="w-5 h-5 text-indigo-400" />,
    title: '100% Plagiarism-Free',
    desc: 'All code, papers, and presentations are crafted from scratch. Turnitin similarity reports provided with every order.',
  },
  {
    icon: <Clock className="w-5 h-5 text-cyan-400" />,
    title: 'Guaranteed On-Time Delivery',
    desc: 'Strict adherence to academic submission deadlines. We deliver complete source code and docs on or before your promised date.',
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
    title: 'Complete Viva Support',
    desc: 'We don’t just give code — we prepare you for your oral viva voce with code walkthroughs, architecture diagrams, and Q&A guides.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-purple-400" />,
    title: '100% Confidential',
    desc: 'Your identity, project topic, code, and paper content remain completely confidential and are never shared or resold.',
  },
  {
    icon: <Headphones className="w-5 h-5 text-amber-400" />,
    title: 'Fast WhatsApp Support',
    desc: 'Direct communication with our team via WhatsApp. Fast response time within 2 hours to answer all your technical questions.',
  },
  {
    icon: <UserCheck className="w-5 h-5 text-rose-400" />,
    title: 'Expert PhD & Dev Team',
    desc: 'Handled by experienced software engineers and PhD research scholars with years of domain expertise.',
  },
];

export function WhyJournify() {
  return (
    <section className="py-28 md:py-36 bg-slate-900/60 relative overflow-hidden">
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span className="label-mono text-emerald-400 text-xs">WHY CHOOSE US</span>
            </div>
          </Reveal>

          <div className="heading-xl text-white">
            <TextReveal text="Why 500+ Students" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="Trust Journify." delay={0.25} />
            </span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: 'easeOut' }}
              className="glass-card rounded-3xl p-8 border border-white/10 hover:border-indigo-500/40 transition-all duration-400 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-indigo-500/40 transition-all duration-300">
                {f.icon}
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                {f.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
