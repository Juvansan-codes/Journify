import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Shield, Layers, Zap, Code2, HeadphonesIcon, RefreshCcw } from 'lucide-react';

const features = [
  { icon: <Shield className="w-5 h-5" />, title: 'Enterprise Security', desc: 'SOC2-compliant infrastructure with end-to-end encryption and zero-trust architecture.' },
  { icon: <Layers className="w-5 h-5" />, title: 'Scalable Architecture', desc: 'Systems designed to grow from startup to enterprise without rebuilding.' },
  { icon: <Zap className="w-5 h-5" />, title: 'Fast Delivery', desc: 'Rapid development cycles with continuous delivery pipelines.' },
  { icon: <Code2 className="w-5 h-5" />, title: 'Modern Stack', desc: 'Built with React, TypeScript, Python, Kubernetes, and more.' },
  { icon: <HeadphonesIcon className="w-5 h-5" />, title: 'Dedicated Support', desc: 'A committed team available 24/7 to ensure smooth operations.' },
  { icon: <RefreshCcw className="w-5 h-5" />, title: 'Agile Process', desc: 'Iterative sprints with transparent communication and fast feedback loops.' },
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
            <TextReveal text="Built for teams that" delay={0.1} />
            <br />
            <TextReveal text="demand excellence." delay={0.3} />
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
