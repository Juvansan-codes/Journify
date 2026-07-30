import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, Cpu, Zap, Target } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';
import { Button } from '../components/ui/Button';

const features = [
  'Resume Parsing',
  'Skill Recommendation',
  'Fresher Match Score',
  'Domain Alignment',
  'Direct Recruiter Connect',
];

export function AIMatch() {
  return (
    <section id="ai-match" className="relative py-28 md:py-36 bg-slate-900 text-white overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/15 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Description */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                <span className="label-mono text-blue-400 text-xs">SMART RECRUITMENT ENGINE</span>
              </div>
            </Reveal>

            <div className="mb-6">
              <h2 className="heading-display text-white">
                <TextReveal text="AI Job Match" delay={0.1} />
              </h2>
            </div>

            <Reveal delay={0.3}>
              <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-lg">
                Accelerate your career journey. Our intelligent AI engine matches IT freshers and engineering graduates with top companies based on project experience, technical stack, and career goals.
              </p>
            </Reveal>

            {/* Feature Pills */}
            <Reveal delay={0.45}>
              <div className="flex flex-wrap gap-2.5 mb-10">
                {features.map((f, i) => (
                  <motion.span
                    key={f}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.4 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700 bg-slate-800/80 text-xs font-medium text-slate-200 hover:border-blue-500/40 hover:text-white transition-all shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    {f}
                  </motion.span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <Button variant="glow" size="lg" href="https://journify.tech/match" target="_blank" rel="noopener noreferrer">
                Try AI Job Match
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Reveal>
          </div>

          {/* Right Floating AI Visual Dashboard */}
          <div className="lg:col-span-6 relative mt-8 lg:mt-0">
            <FloatingCard intensity={5} delay={0.4}>
              <div className="bg-slate-950 rounded-3xl p-7 border border-slate-800 shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">AI Candidate Matcher</p>
                      <p className="text-[11px] font-mono text-slate-400">Model v3.4 • Real-Time Scoring</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Ready
                  </span>
                </div>

                {/* Score Box */}
                <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Compatibility Score</span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md">Top 5% Match</span>
                  </div>
                  
                  {/* Score Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden mb-3">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: '96%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, duration: 1.4, ease: 'easeOut' }}
                    />
                  </div>

                  <div className="flex items-end justify-between">
                    <span className="text-xs text-slate-400">Role: Software Engineer</span>
                    <span className="text-3xl font-black text-white">96%</span>
                  </div>
                </div>

                {/* Skills Verified List */}
                <div className="space-y-2">
                  {[
                    { name: 'Python & FastAPI', score: '98%' },
                    { name: 'React & TypeScript', score: '95%' },
                    { name: 'SQL & Database Architecture', score: '92%' },
                    { name: 'Git & Cloud Deployment', score: '94%' },
                  ].map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.0 + i * 0.08, duration: 0.4 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-xs font-medium text-slate-200 flex-1">{skill.name}</span>
                      <span className="text-[11px] font-mono text-blue-400 font-semibold">{skill.score}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
