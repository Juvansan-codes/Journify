import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Quote, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    quote: 'Got my final year project done perfectly. Team helped me through viva too!',
    name: 'Arun K.',
    role: 'B.E CSE',
    company: 'Anna University',
    initials: 'AK',
  },
  {
    quote: 'Paper accepted in IEEE conference. Excellent writing quality!',
    name: 'Priya S.',
    role: 'M.Tech IT',
    company: 'VIT Vellore',
    initials: 'PS',
  },
  {
    quote: 'Plagiarism went from 35% to 4%. Very professional and fast!',
    name: 'Rahul M.',
    role: 'B.Tech ECE',
    company: 'SRM Chennai',
    initials: 'RM',
  },
  {
    quote: 'Scopus journal paper published! Amazing quality at affordable price.',
    name: 'Deepa R.',
    role: 'M.E CSE',
    company: 'PSG Tech',
    initials: 'DR',
  },
  {
    quote: 'Complete source code with documentation delivered on time. Very supportive team during the entire process.',
    name: 'Karthik V.',
    role: 'B.E IT',
    company: 'Sathyabama',
    initials: 'KV',
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <section className="py-32 md:py-44 bg-cream overflow-hidden">
      <div className="container-wide mb-16 md:mb-20">
        <Reveal>
          <span className="label-mono mb-6 block">Student Reviews</span>
        </Reveal>
        <div className="heading-xl text-ink max-w-2xl">
          <TextReveal text="What students say" delay={0.1} />
          <br />
          <TextReveal text="after delivery." delay={0.2} />
        </div>
        <Reveal delay={0.3}>
          <p className="body-lg max-w-[460px] mt-6">
            Real feedback from real students across final year projects, papers and plagiarism support.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <a
            href="https://wa.me/917904203916"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Join 500+ Students
          </a>
        </Reveal>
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
