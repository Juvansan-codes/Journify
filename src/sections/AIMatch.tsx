import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';
import { Button } from '../components/ui/Button';

const features = [
  'Resume Analysis',
  'Skill Matching',
  'Career Recommendations',
  'Portfolio Insights',
  'Smart Hiring',
];

export function AIMatch() {
  return (
    <section id="ai-match" className="relative py-32 md:py-44 bg-black text-white overflow-hidden noise">
      {/* Accent glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/[0.06] blur-[150px] pointer-events-none" />

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <Reveal>
              <span className="label-mono mb-8 block">AI-Powered Platform</span>
            </Reveal>

            <div className="mb-8">
              <h2 className="heading-display text-white">
                <TextReveal text="AI Job Match" delay={0.1} />
              </h2>
            </div>

            <Reveal delay={0.3}>
              <p className="text-xl text-white/40 leading-relaxed mb-10 max-w-[480px]">
                Find the perfect IT fresher job using artificial intelligence. Our platform analyzes your skills,
                experience, and aspirations to match you with opportunities that truly fit.
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-wrap gap-3 mb-12">
                {features.map((f, i) => (
                  <motion.span
                    key={f}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-sm text-white/60 hover:border-accent/40 hover:text-white transition-all duration-400"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    {f}
                  </motion.span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <Button variant="glow" size="lg" href="https://journify.tech/match">
                Try AI Match
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Reveal>
          </div>

          {/* Right — Dashboard */}
          <div className="hidden lg:block">
            <FloatingCard intensity={5} delay={0.4}>
              <div className="bg-card-dark rounded-3xl border border-white/[0.06] p-7">
                {/* Header */}
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">AI Job Match Engine</p>
                    <p className="text-[11px] text-white/30">Candidate Analysis v3.2</p>
                  </div>
                </div>

                {/* Score */}
                <div className="bg-white/[0.04] rounded-2xl p-6 mb-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-white/30">Match Score</span>
                    <span className="text-[11px] font-semibold text-green-400">Excellent Fit</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden mb-3">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-green-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: '96%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-black text-white">96%</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  {['Python & Django', 'React & JavaScript', 'Data Analysis', 'SQL & Databases'].map(
                    (skill, i) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.2 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-sm text-white/70 font-medium flex-1">{skill}</span>
                        <span className="text-[11px] text-white/30 font-mono">{97 - i * 3}%</span>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
