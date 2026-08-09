import { ArrowRight, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-32 md:py-44 bg-accent-pink overflow-hidden text-center text-black border-b-[6px] border-black">
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

      <div className="container-wide relative z-10">
        <div className="bg-white rounded-xl border-2 border-black brutal-shadow max-w-5xl mx-auto p-8 md:p-20">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-accent-yellow border-2 border-black text-black font-black uppercase tracking-widest text-sm mb-10 brutal-shadow-sm">
              <Sparkles className="w-5 h-5" />
              <span>GET STARTED TODAY</span>
            </div>
          </Reveal>

          <div className="heading-xl text-black mb-10 uppercase">
            <TextReveal text="Ready to Get Your" delay={0.1} />
            <br />
            <span className="bg-accent-cyan px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="Project Done Right?" delay={0.3} />
            </span>
          </div>

          <Reveal delay={0.5}>
            <p className="text-xl md:text-2xl font-bold text-black max-w-2xl mx-auto mb-12 uppercase border-t-4 border-black pt-8">
              Join 500+ engineering students across India who trusted Journify for their final year projects, research papers, and academic success.
            </p>
          </Reveal>

          <Reveal delay={0.65}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="https://wa.me/917904203916"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto gap-4 px-10 py-5 text-lg font-black uppercase bg-black text-white hover:bg-white hover:text-black border-2 border-black transition-all brutal-shadow"
              >
                <MessageCircle className="w-6 h-6" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-6 h-6" />
              </a>

              <a href="#services" className="inline-flex items-center justify-center w-full sm:w-auto gap-4 px-10 py-5 text-lg font-black uppercase bg-white text-black border-2 border-black hover:bg-accent-yellow transition-all brutal-shadow">
                View Services & Features
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.8}>
            <div className="mt-16 inline-flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-sm font-black uppercase text-black bg-white border-2 border-black px-8 py-4 brutal-shadow-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-black" /> Free Consultation
              </span>
              <span className="hidden md:block w-3 h-3 bg-black" />
              <span>No Advance Payment</span>
              <span className="hidden md:block w-3 h-3 bg-black" />
              <span>Response within 2 Hours</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
