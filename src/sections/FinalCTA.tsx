import { ArrowRight, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Button } from '../components/ui/Button';

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-32 md:py-44 bg-slate-900 overflow-hidden text-center text-white">
      {/* Radiant Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-blue-500/15 blur-[140px] pointer-events-none" />

      <div className="container-wide relative z-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="label-mono text-emerald-400 text-xs">GET STARTED TODAY</span>
          </div>
        </Reveal>

        <div className="heading-display text-white mb-8 max-w-4xl mx-auto">
          <TextReveal text="Ready to Get Your" delay={0.1} />
          <br />
          <span className="gradient-text-emerald">
            <TextReveal text="Project Done Right?" delay={0.3} />
          </span>
        </div>

        <Reveal delay={0.5}>
          <p className="text-base text-slate-300 max-w-lg mx-auto mb-10 leading-relaxed">
            Join 500+ engineering students across India who trusted Journify for their final year projects, research papers, and academic success.
          </p>
        </Reveal>

        <Reveal delay={0.65}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-9 py-4 text-base font-bold rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-all duration-300 shadow-[0_4px_24px_rgba(16,185,129,0.35)] border border-emerald-400/30 group"
            >
              <MessageCircle className="w-5 h-5 text-emerald-100 group-hover:scale-110 transition-transform" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-emerald-200 group-hover:translate-x-1 transition-transform" />
            </a>

            <Button variant="outline" size="lg" href="#services" className="border-slate-700 text-slate-200 hover:text-white hover:border-blue-400 bg-slate-800/80">
              View Services & Features
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.8}>
          <div className="mt-12 inline-flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 bg-slate-800/60 px-6 py-3 rounded-full border border-slate-700 backdrop-blur-md font-medium">
            <span className="flex items-center gap-1.5 text-white">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Free Consultation
            </span>
            <span>•</span>
            <span className="text-white">No Advance Payment</span>
            <span>•</span>
            <span className="text-white">Response within 2 Hours</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
