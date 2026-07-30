import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { ShieldCheck, Clock, Headphones, FileCheck, GraduationCap, UserCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <FileCheck className="w-5 h-5 text-blue-600" />,
    title: '100% Plagiarism-Free',
    desc: 'All code, papers, and presentations are crafted from scratch. Turnitin similarity reports provided with every order.',
  },
  {
    icon: <Clock className="w-5 h-5 text-cyan-600" />,
    title: 'Guaranteed On-Time Delivery',
    desc: 'Strict adherence to academic submission deadlines. We deliver complete source code and docs on or before your promised date.',
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-emerald-600" />,
    title: 'Complete Viva Support',
    desc: 'We don’t just give code — we prepare you for your oral viva voce with code walkthroughs, architecture diagrams, and Q&A guides.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
    title: '100% Confidential',
    desc: 'Your identity, project topic, code, and paper content remain completely confidential and are never shared or resold.',
  },
  {
    icon: <Headphones className="w-5 h-5 text-amber-600" />,
    title: 'Fast WhatsApp Support',
    desc: 'Direct communication with our team via WhatsApp. Fast response time within 2 hours to answer all your technical questions.',
  },
  {
    icon: <UserCheck className="w-5 h-5 text-rose-600" />,
    title: 'Expert PhD & Dev Team',
    desc: 'Handled by experienced software engineers and PhD research scholars with years of domain expertise.',
  },
];

export function WhyJournify() {
  return (
    <section className="py-28 md:py-36 bg-slate-100/70 relative overflow-hidden">
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="label-mono text-emerald-700 text-xs">WHY CHOOSE US</span>
            </div>
          </Reveal>

          <div className="heading-xl text-slate-900">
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
              className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:border-blue-300 transition-all duration-300 shadow-xs">
                {f.icon}
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {f.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
