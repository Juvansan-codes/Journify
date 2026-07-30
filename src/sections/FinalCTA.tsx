import { ArrowRight } from 'lucide-react';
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
          <span className="label-mono mb-10 block">Get Started</span>
        </Reveal>

        <div className="heading-display text-white mb-10 max-w-4xl mx-auto">
          <TextReveal text="Let's Build" delay={0.1} />
          <br />
          <span className="gradient-text">
            <TextReveal text="The Future." delay={0.3} />
          </span>
        </div>

        <Reveal delay={0.5}>
          <p className="text-lg text-white/30 max-w-lg mx-auto mb-14 leading-relaxed">
            Ready to turn your vision into reality? Let's talk about how we can build something extraordinary together.
          </p>
        </Reveal>

        <Reveal delay={0.6}>
          <Button variant="glow" size="xl" href="#contact">
            Book Consultation
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
