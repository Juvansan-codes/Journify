import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const projects = [
  {
    title: 'FinanceFlow Platform',
    category: 'AI · Fintech',
    desc: 'Real-time financial analytics engine powered by custom machine learning models and high-frequency data pipelines.',
    gradient: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    stats: [
      { label: 'Latency', val: '< 12ms' },
      { label: 'Uptime', val: '99.99%' },
    ],
  },
  {
    title: 'HealthSync Ecosystem',
    category: 'Healthcare · SaaS',
    desc: 'HIPAA-compliant patient management system featuring encrypted telehealth streaming and automated triage.',
    gradient: 'linear-gradient(145deg, #0d1117 0%, #161b22 50%, #21262d 100%)',
    stats: [
      { label: 'Compliance', val: 'HIPAA/SOC2' },
      { label: 'Active Users', val: '250k+' },
    ],
  },
  {
    title: 'EcoTrack Analytics',
    category: 'Sustainability · Mobile',
    desc: 'Enterprise carbon footprint tracking application delivering real-time environmental metrics and AI recommendations.',
    gradient: 'linear-gradient(145deg, #1a2332 0%, #0d1b2a 50%, #1b263b 100%)',
    stats: [
      { label: 'CO2 Tracked', val: '1.2M Tons' },
      { label: 'Accuracy', val: '99.4%' },
    ],
  },
  {
    title: 'RetailEdge AI Commerce',
    category: 'E-Commerce · Machine Learning',
    desc: 'Next-generation commerce platform with intelligent predictive personalization and instant dynamic pricing.',
    gradient: 'linear-gradient(145deg, #2d1b2e 0%, #1a1423 50%, #2d1b3d 100%)',
    stats: [
      { label: 'Conv. Lift', val: '+34%' },
      { label: 'Catalog Size', val: '10M+ Items' },
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-32 md:py-44 bg-cream">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 md:mb-28">
          <div className="max-w-2xl">
            <Reveal>
              <span className="label-mono mb-6 block">Selected Work</span>
            </Reveal>
            <div className="heading-xl text-ink">
              <TextReveal text="Projects that speak" delay={0.1} />
              <br />
              <TextReveal text="for themselves." delay={0.25} />
            </div>
          </div>
          <Reveal delay={0.3}>
            <a href="#contact" className="group flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
              View all case studies
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Reveal>
        </div>

        {/* Alternating full-width project cards */}
        <div className="space-y-16 md:space-y-24">
          {projects.map((project, i) => {
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer bg-card rounded-3xl border border-white/[0.08] overflow-hidden p-6 md:p-10 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image/Mockup column */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative overflow-hidden rounded-2xl aspect-[16/10] md:aspect-[16/9] w-full">
                      <motion.div
                        className="w-full h-full relative flex items-center justify-center"
                        style={{ background: project.gradient }}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {/* Grid pattern overlay */}
                        <div
                          className="absolute inset-0 opacity-[0.05]"
                          style={{
                            backgroundImage:
                              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                          }}
                        />

                        {/* Floating UI mockup */}
                        <div className="w-[75%] rounded-xl bg-white/[0.07] backdrop-blur-md border border-white/[0.1] p-5 shadow-2xl">
                          <div className="flex items-center gap-1.5 mb-4">
                            <div className="w-2 h-2 rounded-full bg-white/30" />
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                          </div>
                          <div className="space-y-2 mb-4">
                            <div className="h-2 rounded-full bg-white/20 w-2/3" />
                            <div className="h-2 rounded-full bg-white/10 w-full" />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="h-14 rounded-lg bg-white/[0.05]" />
                            <div className="h-14 rounded-lg bg-white/[0.05]" />
                          </div>
                        </div>

                        {/* Hover button overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                          <span className="text-white text-xs font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-md px-6 py-3 rounded-full opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400 flex items-center gap-2">
                            Explore Case Study
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Info column */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <span className="label-mono text-xs mb-3 block">{project.category}</span>
                    <h3 className="heading-md text-ink mb-4 group-hover:text-accent transition-colors duration-400">
                      {project.title}
                    </h3>
                    <p className="body-lg text-muted text-base mb-8">
                      {project.desc}
                    </p>

                    {/* Stats pills */}
                    <div className="flex items-center gap-6 pt-6 border-t border-black/[0.06]">
                      {project.stats.map((s) => (
                        <div key={s.label}>
                          <p className="text-xl font-bold text-ink">{s.val}</p>
                          <p className="label-mono-muted text-[10px] mt-0.5">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
