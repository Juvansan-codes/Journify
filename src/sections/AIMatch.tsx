import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, Cpu, Zap, Target } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { FloatingCard } from '../components/animations/FloatingCard';

const features = [
  'Resume Parsing',
  'Skill Recommendation',
  'Fresher Match Score',
  'Domain Alignment',
  'Direct Recruiter Connect',
];

export function AIMatch() {
  return (
    <section id="ai-match" className="relative py-28 md:py-36 bg-black text-white overflow-hidden border-b-8 border-white">
      {/* Harsh Dot grid pattern */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '32px 32px' }} />

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left Text Description */}
          <div className="lg:col-span-6 bg-black/80 p-6 border-2 border-white brutal-shadow lg:bg-transparent lg:border-none lg:shadow-none lg:p-0">
            <Reveal>
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-accent-cyan text-black border-2 border-white brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
                <Cpu className="w-5 h-5" />
                <span>SMART RECRUITMENT ENGINE</span>
              </div>
            </Reveal>

            <div className="mb-8 heading-xl text-white uppercase">
              <TextReveal text="AI Job Match" delay={0.1} />
            </div>

            <Reveal delay={0.3}>
              <p className="text-xl md:text-2xl font-bold text-white border-l-4 border-accent-pink pl-6 mb-10 uppercase">
                Accelerate your career journey. Our intelligent AI engine matches IT freshers and engineering graduates with top companies.
              </p>
            </Reveal>

            {/* Feature Pills */}
            <Reveal delay={0.45}>
              <div className="flex flex-wrap gap-4 mb-10">
                {features.map((f, i) => (
                  <motion.span
                    key={f}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.4 }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-black border-2 border-white text-sm font-black uppercase text-white hover:bg-white hover:text-black hover:-translate-y-1 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    {f}
                  </motion.span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <a href="https://journify.tech/match" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-accent-yellow text-black border-2 border-white brutal-shadow hover:bg-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-black uppercase text-lg">
                Try AI Job Match
                <ArrowRight className="w-6 h-6" />
              </a>
            </Reveal>
          </div>

          {/* Right Floating AI Visual Dashboard */}
          <div className="lg:col-span-6 relative mt-12 lg:mt-0">
            <FloatingCard intensity={4} delay={0.4}>
              <div className="bg-black p-8 border-2 border-white brutal-shadow relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b-4 border-white">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent-pink border-2 border-white flex items-center justify-center text-black brutal-shadow-sm flex-shrink-0">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-lg font-black text-white uppercase">AI Candidate Matcher</p>
                      <p className="text-xs font-bold text-white uppercase bg-accent-cyan text-black px-2 py-1 inline-block mt-1">Model v3.4 • Real-Time Scoring</p>
                    </div>
                  </div>

                  <span className="hidden sm:flex text-xs font-black uppercase text-black bg-accent-yellow px-3 py-2 border-2 border-white items-center gap-2 brutal-shadow-sm">
                    <Zap className="w-4 h-4" /> Ready
                  </span>
                </div>

                {/* Score Box */}
                <div className="bg-white text-black p-6 border-2 border-black mb-6 brutal-shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-black uppercase tracking-wider">Compatibility Score</span>
                    <span className="text-xs font-black uppercase bg-accent-cyan border-2 border-black px-3 py-1">Top 5% Match</span>
                  </div>
                  
                  {/* Score Bar */}
                  <div className="w-full h-8 bg-black border-2 border-black overflow-hidden mb-4 relative">
                    <motion.div
                      className="h-full bg-accent-pink border-r-4 border-black"
                      initial={{ width: 0 }}
                      whileInView={{ width: '96%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, duration: 1.4, ease: 'easeOut' }}
                    />
                  </div>

                  <div className="flex items-end justify-between">
                    <span className="text-sm font-bold uppercase border-b-2 border-black pb-1">Role: Software Engineer</span>
                    <span className="text-5xl font-black">96%</span>
                  </div>
                </div>

                {/* Skills Verified List */}
                <div className="space-y-4">
                  {[
                    { name: 'Python & FastAPI', score: '98%' },
                    { name: 'React & TypeScript', score: '95%' },
                    { name: 'SQL & DB Arch', score: '92%' },
                    { name: 'Git & Cloud', score: '94%' },
                  ].map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.0 + i * 0.08, duration: 0.4 }}
                      className="flex items-center gap-4 p-4 bg-black border-2 border-white brutal-shadow-sm"
                    >
                      <div className="w-8 h-8 bg-accent-cyan border-2 border-white flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-black" />
                      </div>
                      <span className="text-sm font-bold uppercase text-white flex-1">{skill.name}</span>
                      <span className="text-sm font-black text-black bg-accent-yellow px-2 py-1 border-2 border-white">{skill.score}</span>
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
