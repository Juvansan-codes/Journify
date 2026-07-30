import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Shield, Clock, Headphones, FileCheck, GraduationCap, BadgeCheck } from 'lucide-react';

const features = [
  { icon: <FileCheck className="w-5 h-5" />, title: 'Plagiarism-Free', desc: 'All content is 100% original. Turnitin reports included with every delivery.' },
  { icon: <Clock className="w-5 h-5" />, title: 'On-Time Delivery', desc: 'We deliver on schedule — no delays, no excuses. Your deadlines are our priority.' },
  { icon: <GraduationCap className="w-5 h-5" />, title: 'Viva Support', desc: 'We prepare you for viva voce with explanation sessions and Q&A practice.' },
  { icon: <Shield className="w-5 h-5" />, title: '100% Confidential', desc: 'Your project details, source code and paper content are never shared with anyone.' },
  { icon: <Headphones className="w-5 h-5" />, title: 'WhatsApp Support', desc: 'Direct communication on WhatsApp. We respond within 2 hours, every time.' },
  { icon: <BadgeCheck className="w-5 h-5" />, title: 'Expert Team', desc: 'PhD scholars and experienced developers handle your projects and papers.' },
];

export function WhyJournify() {
  return (
    <section className="py-32 md:py-44 bg-cream">
      <div className="container-wide">
        <div className="max-w-3xl mb-20 md:mb-28">
          <Reveal>
            <span className="label-mono mb-6 block">Why Journify</span>
          </Reveal>
          <div className="heading-xl text-ink">
            <TextReveal text="Why 500+ students" delay={0.1} />
            <br />
            <TextReveal text="trust us." delay={0.3} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group py-10 border-b border-white/[0.08]"
            >
              <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center text-muted group-hover:bg-accent group-hover:text-white transition-all duration-500 mb-6">
                {f.icon}
              </div>
              <h4 className="text-lg font-bold text-ink mb-2 group-hover:text-accent transition-colors duration-400">
                {f.title}
              </h4>
              <p className="text-sm text-muted leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
