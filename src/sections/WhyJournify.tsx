import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { ShieldCheck, Clock, Headphones, FileCheck, GraduationCap, UserCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <FileCheck className="w-8 h-8 text-black" />,
    title: '100% Plagiarism-Free',
    desc: 'All code, papers, and presentations are crafted from scratch. Turnitin similarity reports provided with every order.',
  },
  {
    icon: <Clock className="w-8 h-8 text-black" />,
    title: 'Guaranteed On-Time Delivery',
    desc: 'Strict adherence to academic submission deadlines. We deliver complete source code and docs on or before your promised date.',
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-black" />,
    title: 'Complete Viva Support',
    desc: 'We don’t just give code — we prepare you for your oral viva voce with code walkthroughs, architecture diagrams, and Q&A guides.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-black" />,
    title: '100% Confidential',
    desc: 'Your identity, project topic, code, and paper content remain completely confidential and are never shared or resold.',
  },
  {
    icon: <Headphones className="w-8 h-8 text-black" />,
    title: 'Fast WhatsApp Support',
    desc: 'Direct communication with our team via WhatsApp. Fast response time within 2 hours to answer all your technical questions.',
  },
  {
    icon: <UserCheck className="w-8 h-8 text-black" />,
    title: 'Expert PhD & Dev Team',
    desc: 'Handled by experienced software engineers and PhD research scholars with years of domain expertise.',
  },
];

export function WhyJournify() {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];

  return (
    <section className="py-28 md:py-36 bg-white border-b-[6px] border-black relative overflow-hidden">
      {/* Brutalist lines background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #94A3B8 0, #94A3B8 2px, transparent 2px, transparent 40px)' }} />
      
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-16 md:mb-24 bg-white p-6 md:p-12 rounded-xl border-2 border-black brutal-shadow">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-yellow text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
              <Sparkles className="w-5 h-5 text-black" />
              <span>WHY CHOOSE US</span>
            </div>
          </Reveal>

          <div className="heading-xl text-black uppercase">
            <TextReveal text="Why 500+ Students" delay={0.1} />
            <br />
            <span className="bg-accent-pink px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="Trust Journify." delay={0.25} />
            </span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: 'easeOut' }}
              className="bg-white p-8 rounded-xl border-2 border-black brutal-shadow hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all group flex flex-col"
            >
              <div className={`w-16 h-16 ${bgColors[i % bgColors.length]} border-2 border-black flex items-center justify-center mb-8 brutal-shadow-sm flex-shrink-0`}>
                {f.icon}
              </div>

              <h3 className="text-xl font-black text-black uppercase leading-tight mb-4 group-hover:text-accent-pink transition-colors">
                {f.title}
              </h3>

              <p className="text-base font-bold text-black leading-relaxed border-t-4 border-black pt-4 flex-1">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
