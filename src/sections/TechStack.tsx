import { motion } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Code2 } from 'lucide-react';

const domains = [
  { name: 'Machine Learning', abbr: 'ML', color: '#6366F1' },
  { name: 'Deep Learning', abbr: 'DL', color: '#8B5CF6' },
  { name: 'Artificial Intelligence', abbr: 'AI', color: '#EC4899' },
  { name: 'Internet of Things', abbr: 'IoT', color: '#06B6D4' },
  { name: 'Web Development', abbr: 'Web', color: '#38BDF8' },
  { name: 'Android / Mobile', abbr: 'App', color: '#10B981' },
  { name: 'Blockchain Tech', abbr: 'BC', color: '#F59E0B' },
  { name: 'Cloud Computing', abbr: 'CC', color: '#3B82F6' },
  { name: 'Cybersecurity', abbr: 'CS', color: '#EF4444' },
  { name: 'Data Science', abbr: 'DS', color: '#A855F7' },
  { name: 'Computer Vision', abbr: 'CV', color: '#14B8A6' },
  { name: 'NLP & LLMs', abbr: 'NLP', color: '#6366F1' },
];

export function TechStack() {
  return (
    <section className="py-28 md:py-36 bg-slate-900/60 relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Code2 className="w-3.5 h-3.5 text-purple-400" />
              <span className="label-mono text-purple-400 text-xs">TECHNICAL EXPERTISE</span>
            </div>
          </Reveal>
          
          <div className="heading-xl text-white mb-4">
            <TextReveal text="Engineering Domains" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="We Cover." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="body-lg max-w-lg text-slate-300">
              Our engineering team builds final year projects and writes research papers across all modern computer science and electronics domains.
            </p>
          </Reveal>
        </div>

        {/* Domain Badge Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="glass-card rounded-2xl p-5 border border-white/10 hover:border-indigo-500/40 transition-all duration-300 cursor-pointer flex flex-col items-center text-center group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold font-mono text-base mb-3 transition-transform duration-300 group-hover:scale-110 shadow-md"
                style={{
                  backgroundColor: `${domain.color}20`,
                  color: domain.color,
                  border: `1px solid ${domain.color}40`,
                }}
              >
                {domain.abbr}
              </div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                {domain.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
