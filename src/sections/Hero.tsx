import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';
import { Button } from '../components/ui/Button';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-slate-950 pt-28 pb-20 lg:pt-36 lg:pb-32">
      {/* Radiant ambient glow meshes */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/15 blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[20%] w-[350px] h-[350px] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-wide w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column — Text & CTAs */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-mono font-bold tracking-wider text-cyan-300 uppercase">
                  INDIA'S #1 ACADEMIC & PROJECT PLATFORM
                </span>
              </div>
            </Reveal>

            <div className="heading-display mb-8">
              <TextReveal text="Your Project." delay={0.2} />
              <br />
              <span className="gradient-text">
                <TextReveal text="Our Expertise." delay={0.35} />
              </span>
            </div>

            <Reveal delay={0.5}>
              <p className="body-lg max-w-[540px] mb-10 text-slate-300">
                Complete engineering project implementation with working source code, documentation, IEEE research papers, and viva voce support. Trusted by 500+ students across India.
              </p>
            </Reveal>

            <Reveal delay={0.65}>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="glow" size="lg" href="#services">
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Button>

                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 text-sm font-bold rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_4px_24px_rgba(16,185,129,0.35)] transition-all duration-300 border border-emerald-400/30 group"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-100 group-hover:scale-110 transition-transform" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            {/* Micro feature badges */}
            <Reveal delay={0.8}>
              <div className="mt-12 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>No Advance Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  <span>Turnitin Safe</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Full Viva Prep</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Floating Visual Card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <FloatingCard intensity={6} delay={0.4} className="relative z-10">
              <div className="glass-card rounded-3xl p-7 border border-white/10 shadow-2xl relative overflow-hidden">
                {/* Accent top glow inside card */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Card header chrome */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                    Journify Suite v2.5
                  </span>
                </div>

                {/* Key statistics grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-slate-900/80 rounded-2xl p-4 border border-white/5">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Projects Delivered</span>
                    <span className="text-2xl font-black text-white">500+</span>
                    <span className="text-[11px] font-medium text-emerald-400 block mt-0.5">100% On-Time</span>
                  </div>
                  <div className="bg-slate-900/80 rounded-2xl p-4 border border-white/5">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Papers Published</span>
                    <span className="text-2xl font-black text-white">200+</span>
                    <span className="text-[11px] font-medium text-indigo-400 block mt-0.5">IEEE & Scopus</span>
                  </div>
                </div>

                {/* Animated progress bar card */}
                <div className="bg-slate-900/80 rounded-2xl p-5 border border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-300">Plagiarism Report</span>
                    <span className="text-emerald-400 font-mono">3% (Turnitin Clean)</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: '97%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Source Code: Complete</span>
                    <span>PPT: Included</span>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Floating Trust Badge - Bottom Left */}
            <FloatingCard intensity={12} delay={0.8} className="absolute -bottom-6 -left-6 z-20 hidden sm:block">
              <div className="glass rounded-2xl p-4 border border-white/10 shadow-xl flex items-center gap-3 bg-slate-900/90">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Viva Guaranteed</p>
                  <p className="text-[10px] text-slate-400">Full Preparation & Support</p>
                </div>
              </div>
            </FloatingCard>

            {/* Floating Badge - Top Right */}
            <FloatingCard intensity={10} delay={1.0} className="absolute -top-5 -right-4 z-20 hidden sm:block">
              <div className="glass rounded-2xl px-4 py-3 border border-indigo-500/30 bg-slate-900/90 shadow-xl">
                <span className="text-[10px] font-mono text-cyan-300 uppercase block">Response Time</span>
                <span className="text-xl font-black text-white">&lt; 2 Hours</span>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
