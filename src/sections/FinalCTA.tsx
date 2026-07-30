import { ArrowRight, MessageCircle } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Button } from '../components/ui/Button';

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-40 md:py-56 bg-black overflow-hidden noise">
      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/[0.06] blur-[180px] pointer-events-none" />

      <div className="container-wide relative z-10 text-center">
        <Reveal>
          <span className="label-mono mb-10 block">Need Help?</span>
        </Reveal>

        <div className="heading-display text-white mb-10 max-w-4xl mx-auto">
          <TextReveal text="Ready to Get Your" delay={0.1} />
          <br />
          <span className="gradient-text">
            <TextReveal text="Project Done Right?" delay={0.3} />
          </span>
        </div>

        <Reveal delay={0.5}>
          <p className="text-lg text-white/30 max-w-lg mx-auto mb-14 leading-relaxed">
            Join 500+ students who trusted Journify for their final year projects, research papers and academic success.
          </p>
        </Reveal>

        <Reveal delay={0.6}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 text-base font-semibold rounded-full bg-green-600 text-white hover:bg-green-500 transition-colors duration-500 shadow-[0_0_40px_rgba(34,197,94,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <Button variant="outline" size="lg" href="#services">
              View Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.8}>
          <p className="text-sm text-white/20 mt-10">
            Free consultation · No advance payment · Response within 2 hours
          </p>
        </Reveal>
      </div>
    </section>
  );
}
