import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';
import { Button } from '../components/ui/Button';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-white pt-28 pb-20 lg:pt-36 lg:pb-32 border-b-[6px] border-black">
      <div
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)',
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container-wide w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left Column — Text & CTAs */}
          <div className="lg:col-span-7 bg-white/90 p-4 rounded-xl border-2 border-black brutal-shadow lg:bg-transparent lg:border-none lg:shadow-none lg:p-0 backdrop-blur-sm lg:backdrop-blur-none">
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-accent-yellow rounded-xl border-2 border-black brutal-shadow mb-8 uppercase font-black text-black">
                <span className="flex h-3 w-3 bg-black" />
                <span className="text-sm tracking-widest">
                  INDIA'S #1 ACADEMIC & PROJECT PLATFORM
                </span>
              </div>
            </Reveal>

            {/*
              Promoted from <div> to <h1>: the home page previously had no
              level-1 heading at all, so screen-reader users landing on the
              site got no page title in the heading outline (WCAG 1.3.1).
            */}
            <h1 className="heading-display mb-8 text-black">
              <TextReveal text="Your Project." delay={0.2} />
              <br />
              <span className="bg-accent-pink px-4 inline-block -skew-x-6 border-2 border-black mt-4 brutal-shadow-sm">
                <TextReveal text="Our Expertise." delay={0.35} />
              </span>
            </h1>

            <Reveal delay={0.5}>
              <p className="text-xl md:text-2xl font-bold text-black max-w-[600px] mb-10 leading-relaxed border-l-8 border-accent-cyan pl-6 uppercase">
                Complete engineering project implementation with working source code, documentation, IEEE research papers, and viva voce support. Trusted by 500+ students.
              </p>
            </Reveal>

            <Reveal delay={0.65}>
              <div className="flex flex-wrap items-center gap-6">
                <Button variant="primary" size="xl" href="#services">
                  Explore Services
                  <ArrowRight className="w-6 h-6" />
                </Button>

                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 text-lg font-black rounded-md bg-accent-cyan text-black transition-all duration-200 border-2 border-black uppercase brutal-shadow brutal-hover"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            {/* Micro feature badges */}
            <Reveal delay={0.8}>
              <div className="mt-14 flex flex-wrap items-center gap-6 text-sm font-black uppercase text-black">
                <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-2 brutal-shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-accent-pink" />
                  <span>No Advance Payment</span>
                </div>
                <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-2 brutal-shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-accent-cyan" />
                  <span>Turnitin Safe</span>
                </div>
                <div className="flex items-center gap-3 bg-white border-2 border-black px-4 py-2 brutal-shadow-sm">
                  <Award className="w-5 h-5 text-accent-yellow" />
                  <span>Full Viva Prep</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Floating Visual Card */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            <FloatingCard intensity={4} delay={0.4} className="relative z-10">
              <div className="bg-white p-8 rounded-xl border-2 border-black brutal-shadow relative overflow-hidden">
                {/* Accent block inside card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan border-l-4 border-b-4 border-black pointer-events-none" />

                {/* Card header chrome */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b-4 border-black relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-accent-pink border-2 border-black" />
                    <div className="w-5 h-5 bg-accent-yellow border-2 border-black" />
                    <div className="w-5 h-5 bg-accent-cyan border-2 border-black" />
                  </div>
                  <span className="text-sm font-black text-black bg-white border-2 border-black px-4 py-1 uppercase tracking-widest">
                    Journify Suite v3.0
                  </span>
                </div>

                {/* Key statistics grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-accent-yellow p-5 rounded-xl border-2 border-black brutal-shadow-sm">
                    <span className="text-xs font-black uppercase text-black block mb-2 tracking-widest">Projects Delivered</span>
                    <span className="text-4xl font-black text-black block mb-1">500+</span>
                    <span className="text-sm font-bold text-black bg-white border-2 border-black px-2 py-1 inline-block uppercase">100% On-Time</span>
                  </div>
                  <div className="bg-accent-pink p-5 rounded-xl border-2 border-black brutal-shadow-sm">
                    <span className="text-xs font-black uppercase text-black block mb-2 tracking-widest">Papers Published</span>
                    <span className="text-4xl font-black text-black block mb-1">200+</span>
                    <span className="text-sm font-bold text-black bg-white border-2 border-black px-2 py-1 inline-block uppercase">IEEE & Scopus</span>
                  </div>
                </div>

                {/* Animated progress bar card */}
                <div className="bg-white p-6 rounded-xl border-2 border-black brutal-shadow-sm space-y-6">
                  <div className="flex items-center justify-between text-sm font-black uppercase">
                    <span className="text-black">Plagiarism Report</span>
                    <span className="text-black bg-accent-cyan border-2 border-black px-3 py-1">3% (Clean)</span>
                  </div>

                  <div className="w-full h-6 bg-white border-2 border-black overflow-hidden relative">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 8px)' }} />
                    <motion.div
                      className="h-full bg-accent-yellow border-r-4 border-black relative z-10"
                      initial={{ width: 0 }}
                      whileInView={{ width: '97%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-black font-black uppercase">
                    <span className="border-b-2 border-black pb-1">Source Code: Complete</span>
                    <span className="border-b-2 border-black pb-1">PPT: Included</span>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Floating Trust Badge - Bottom Left */}
            <FloatingCard intensity={8} delay={0.8} className="absolute -bottom-8 -left-8 z-20 hidden sm:block">
              <div className="bg-accent-cyan p-4 rounded-xl border-2 border-black brutal-shadow flex items-center gap-4">
                <div className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center text-black">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-black text-black uppercase">Viva Guaranteed</p>
                  <p className="text-xs font-bold text-black uppercase">Full Prep & Support</p>
                </div>
              </div>
            </FloatingCard>

            {/* Floating Badge - Top Right */}
            <FloatingCard intensity={6} delay={1.0} className="absolute -top-6 -right-6 z-20 hidden sm:block">
              <div className="bg-accent-pink px-6 py-4 rounded-xl border-2 border-black brutal-shadow">
                <span className="text-xs font-black text-black uppercase block tracking-widest mb-1">Response Time</span>
                <span className="text-2xl font-black text-black uppercase">&lt; 2 Hours</span>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
