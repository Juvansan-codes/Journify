import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const steps = [
  { num: '01', title: 'Choose Service', desc: 'Browse our packages and pick the one that fits your need.' },
  { num: '02', title: 'Discuss on WhatsApp', desc: 'We contact you within 2 hours to understand your exact requirements.' },
  { num: '03', title: 'We Deliver', desc: 'Our experts deliver everything — code, paper, PPT — on time.' },
  { num: '04', title: 'Full Support', desc: 'We stay through viva, revisions and resubmissions.' },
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
          <span className="label-mono mb-6 block">Simple Process</span>
        </Reveal>
        <div className="heading-xl text-ink max-w-3xl">
          <TextReveal text="How it works." delay={0.1} />
        </div>
        <Reveal delay={0.3}>
          <p className="body-lg max-w-[460px] mt-6">
            4 simple steps — no registration required, no advance payment.
          </p>
        </Reveal>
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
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
