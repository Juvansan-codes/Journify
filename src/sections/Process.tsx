import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const steps = [
  { num: '01', title: 'Discover', desc: 'Deep-dive into your goals, users, and market landscape.' },
  { num: '02', title: 'Research', desc: 'Validate assumptions with data, benchmarks, and user insights.' },
  { num: '03', title: 'Design', desc: 'Craft intuitive interfaces and scalable system architecture.' },
  { num: '04', title: 'Develop', desc: 'Engineer robust solutions with clean, maintainable code.' },
  { num: '05', title: 'Deploy', desc: 'Seamless launch with CI/CD pipelines and zero downtime.' },
  { num: '06', title: 'Grow', desc: 'Optimize performance and expand as your business scales.' },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%']);

  return (
    <section className="py-32 md:py-44 bg-surface overflow-hidden">
      <div className="container-wide mb-16 md:mb-24">
        <Reveal>
          <span className="label-mono mb-6 block">Our Process</span>
        </Reveal>
        <div className="heading-xl text-ink max-w-3xl">
          <TextReveal text="From concept to" delay={0.1} />
          <br />
          <TextReveal text="scale in six steps." delay={0.25} />
        </div>
      </div>

      <div ref={containerRef} className="container-wide">
        {/* Progress line */}
        <div className="relative h-px bg-white/[0.08] mb-16 hidden md:block">
          <motion.div
            className="absolute top-0 left-0 h-full bg-accent"
            style={{ width: lineWidth }}
          />
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="text-5xl md:text-6xl font-black text-white/[0.1] group-hover:text-accent/40 transition-colors duration-700 mb-4 leading-none">
                {step.num}
              </div>
              <h4 className="text-base font-bold text-ink mb-2 group-hover:text-accent transition-colors duration-400">
                {step.title}
              </h4>
              <p className="text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
