import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, MessageCircle } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';
import { Button } from '../components/ui/Button';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Gradient orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-accent/[0.12] blur-[150px] animate-gradient-drift pointer-events-none" />
      <div className="absolute bottom-[-30%] left-[-15%] w-[500px] h-[500px] rounded-full bg-accent/[0.08] blur-[120px] animate-pulse-soft pointer-events-none" />

      <div className="container-wide w-full pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left — 7 columns */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <span className="label-mono inline-flex items-center gap-3 mb-10">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                PROJECTS • PAPERS • ACADEMIC SERVICES
              </span>
            </Reveal>

            <div className="heading-display mb-10">
              <TextReveal text="Your Project." delay={0.2} />
              <br />
              <span className="gradient-text">
                <TextReveal text="Our Expertise." delay={0.35} />
              </span>
            </div>

            <Reveal delay={0.6}>
              <p className="body-lg max-w-[500px] mb-12">
                Complete implementation with source code, documentation and viva support.
                Trusted by 500+ engineering students across Tamil Nadu and India.
              </p>
            </Reveal>

            <Reveal delay={0.75}>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" href="#services">
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-full bg-green-600 text-white hover:bg-green-500 transition-colors duration-500"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </Reveal>

            {/* Scroll indicator */}
            <Reveal delay={1}>
              <div className="mt-20 hidden md:flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown className="w-4 h-4 text-muted" />
                </motion.div>
                <span className="label-mono-muted">Scroll to explore</span>
              </div>
            </Reveal>
          </div>

          {/* Right — 5 columns — Floating Dashboard */}
          <div className="lg:col-span-5 hidden lg:block relative">
            {/* Main dashboard card */}
            <FloatingCard intensity={6} delay={0.5} className="relative z-10">
              <div className="bg-card rounded-3xl border border-white/[0.08] shadow-[0_20px_80px_rgba(0,0,0,0.5)] p-7">
                {/* Window chrome */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <div className="h-5 flex-1 rounded-md bg-surface mx-4" />
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Projects', val: '500+', delta: 'Delivered' },
                    { label: 'Papers', val: '200+', delta: 'Published' },
                    { label: 'Satisfaction', val: '98%', delta: 'Rate' },
                  ].map((m) => (
                    <div key={m.label} className="bg-surface rounded-2xl p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted mb-1">{m.label}</p>
                      <p className="text-xl font-bold text-ink">{m.val}</p>
                      <p className="text-[11px] font-semibold text-green-600">{m.delta}</p>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="bg-surface rounded-2xl p-5 h-32 flex items-end gap-[5px]">
                  {[35, 55, 40, 70, 50, 85, 60, 90, 45, 80, 65, 95, 70, 88].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-md"
                      style={{ background: i === 13 ? '#A855F7' : 'rgba(168,85,247,0.18)' }}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 + i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ))}
                </div>
              </div>
            </FloatingCard>

            {/* Floating badge — bottom left */}
            <FloatingCard intensity={12} delay={0.9} className="absolute -bottom-5 -left-6 z-20">
              <div className="glass rounded-2xl px-5 py-4 shadow-lg flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-white">Delivered</p>
                  <p className="text-[11px] text-muted">On time, every time</p>
                </div>
              </div>
            </FloatingCard>

            {/* Floating badge — top right */}
            <FloatingCard intensity={10} delay={1.1} className="absolute -top-3 -right-3 z-20">
              <div className="bg-card-dark border border-white/[0.08] rounded-2xl px-5 py-4 shadow-xl text-white">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1">Response</p>
                <p className="text-2xl font-black text-white">2 hrs</p>
              </div>
            </FloatingCard>

            {/* Code snippet card */}
            <FloatingCard intensity={8} delay={1.3} className="absolute top-1/2 -right-12 z-20">
              <div className="glass-dark rounded-xl px-4 py-3 shadow-xl font-mono text-[11px]">
                <p className="text-green-400">✓ Plagiarism Free</p>
                <p className="text-white/70">  <span className="text-accent">100%</span> Original Content</p>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
