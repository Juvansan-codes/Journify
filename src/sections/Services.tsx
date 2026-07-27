import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const services = [
  { label: 'AI Engineering', desc: 'Custom ML models, NLP pipelines, and intelligent automation.' },
  { label: 'Web Platforms', desc: 'High-performance applications built for scale and speed.' },
  { label: 'Mobile Apps', desc: 'Native and cross-platform experiences users love.' },
  { label: 'Cloud Infrastructure', desc: 'Resilient architecture on AWS, GCP, and Azure.' },
  { label: 'Enterprise Software', desc: 'Mission-critical systems with security and compliance.' },
  { label: 'DevOps & SRE', desc: 'CI/CD, observability, and infrastructure as code.' },
];

export function Services() {
  return (
    <section id="services" className="py-32 md:py-44 bg-cream">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Left — sticky heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="label-mono mb-6 block">Services</span>
            </Reveal>
            <div className="heading-xl text-ink mb-8">
              <TextReveal text="Real Solutions." delay={0.1} />
              <br />
              <TextReveal text="Real Outcomes." delay={0.25} />
            </div>
            <Reveal delay={0.4}>
              <p className="body-lg max-w-[400px]">
                We partner with ambitious organizations to design, build, and scale digital products that create lasting value.
              </p>
            </Reveal>
          </div>

          {/* Right — service list */}
          <div className="lg:col-span-7">
            <div className="flex flex-col">
              {services.map((service, i) => (
                <motion.a
                  key={service.label}
                  href="#contact"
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
          </div>
        </div>
      </div>
    </section>
  );
}
