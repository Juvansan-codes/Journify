import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const services = [
  { label: 'Project Implementation', desc: 'Final year & mini projects with complete source code, documentation and viva support.' },
  { label: 'Conference Papers', desc: 'IEEE & Springer formatted papers written by PhD scholars. Plagiarism-free guaranteed.' },
  { label: 'Journal Papers', desc: 'Scopus & SCI indexed journal papers with strong methodology and results.' },
  { label: 'PPT Presentation', desc: 'Professional slides with charts, diagrams, speaker notes and editable PPTX.' },
  { label: 'Plagiarism Removal', desc: 'Turnitin-safe content with AI humanizing and plagiarism report included.' },
];

export function Services() {
  return (
    <section id="services" className="py-32 md:py-44 bg-cream">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Left — sticky heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="label-mono mb-6 block">What We Do</span>
            </Reveal>
            <div className="heading-xl text-ink mb-8">
              <TextReveal text="Everything You" delay={0.1} />
              <br />
              <TextReveal text="Need for" delay={0.2} />
              <br />
              <span className="gradient-text">
                <TextReveal text="Academic Success." delay={0.35} />
              </span>
            </div>
            <Reveal delay={0.4}>
              <p className="body-lg max-w-[400px]">
                From project implementation to research papers — we handle it all so you can focus on learning.
              </p>
            </Reveal>
          </div>

          {/* Right — service list */}
          <div className="lg:col-span-7">
            <div className="flex flex-col">
              {services.map((service, i) => (
                <motion.a
                  key={service.label}
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative"
                >
                  <div className="flex items-center justify-between py-8 md:py-10 border-b border-white/[0.08] cursor-pointer">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-4 mb-2">
                        <span className="label-mono-muted text-[11px]">0{i + 1}</span>
                        <h3 className="heading-md text-ink group-hover:text-accent transition-colors duration-500">
                          {service.label}
                        </h3>
                      </div>
                      <p className="text-sm text-muted max-w-[400px] pl-12 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
                        {service.desc}
                      </p>
                    </div>
                    <motion.div
                      className="text-muted group-hover:text-accent transition-colors duration-500"
                      whileHover={{ x: 4 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <Reveal delay={0.5}>
              <div className="mt-10 flex items-center gap-3">
                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp for pricing
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
