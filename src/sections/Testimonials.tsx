import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Journify transformed our entire digital infrastructure. Their AI solutions reduced processing time by 70% and the team was exceptionally professional throughout.',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechVenture Inc.',
    initials: 'SC',
  },
  {
    quote: "The quality of work exceeded every expectation. They didn't just build software — they understood our business and delivered a product users genuinely love.",
    name: 'Marcus Williams',
    role: 'CEO',
    company: 'DataFlow Labs',
    initials: 'MW',
  },
  {
    quote: 'Working with Journify was like having an elite engineering team on demand. They shipped faster than our internal team while maintaining exceptional code quality.',
    name: 'Elena Rodriguez',
    role: 'VP Engineering',
    company: 'ScaleUp AI',
    initials: 'ER',
  },
  {
    quote: 'Their AI Match platform completely transformed our hiring. We reduced time-to-hire by 40% while finding significantly better-qualified candidates.',
    name: 'David Park',
    role: 'Head of HR',
    company: 'GrowthMetrics',
    initials: 'DP',
  },
  {
    quote: "From concept to production in 8 weeks. Journify's process is incredibly efficient without compromising on quality or attention to detail.",
    name: 'Amanda Foster',
    role: 'Product Director',
    company: 'NovaTech',
    initials: 'AF',
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <section className="py-32 md:py-44 bg-cream overflow-hidden">
      <div className="container-wide mb-16 md:mb-20">
        <Reveal>
          <span className="label-mono mb-6 block">Testimonials</span>
        </Reveal>
        <div className="heading-xl text-ink max-w-2xl">
          <TextReveal text="What our" delay={0.1} />
          <br />
          <TextReveal text="clients say." delay={0.2} />
        </div>
      </div>

      <div ref={containerRef} className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-cream to-transparent z-10" />

        <motion.div
          className="flex gap-6 px-10 md:px-20"
          animate={isInView ? { x: [0, -900] } : {}}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="glass rounded-3xl p-8 md:p-10 w-[320px] sm:w-[400px] md:w-[460px] flex-shrink-0"
            >
              <Quote className="w-7 h-7 text-accent/20 mb-6" />
              <p className="text-[15px] text-ink leading-relaxed mb-8">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white text-xs font-bold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-[12px] text-muted">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
