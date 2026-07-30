import { motion } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Code2 } from 'lucide-react';

const domains = [
  { name: 'Machine Learning', abbr: 'ML', color: '#2563EB' },
  { name: 'Deep Learning', abbr: 'DL', color: '#0284C7' },
  { name: 'Artificial Intelligence', abbr: 'AI', color: '#0EA5E9' },
  { name: 'Internet of Things', abbr: 'IoT', color: '#06B6D4' },
  { name: 'Web Development', abbr: 'Web', color: '#0284C7' },
  { name: 'Android / Mobile', abbr: 'App', color: '#10B981' },
  { name: 'Blockchain Tech', abbr: 'BC', color: '#F59E0B' },
  { name: 'Cloud Computing', abbr: 'CC', color: '#2563EB' },
  { name: 'Cybersecurity', abbr: 'CS', color: '#EF4444' },
  { name: 'Data Science', abbr: 'DS', color: '#0284C7' },
  { name: 'Computer Vision', abbr: 'CV', color: '#14B8A6' },
  { name: 'NLP & LLMs', abbr: 'NLP', color: '#2563EB' },
];

export function TechStack() {
  return (
    <section className="py-28 md:py-36 bg-slate-100/70 relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-6 shadow-xs">
              <Code2 className="w-3.5 h-3.5 text-blue-600" />
              <span className="label-mono text-blue-700 text-xs">TECHNICAL EXPERTISE</span>
            </div>
          </Reveal>
          
          <div className="heading-xl text-slate-900 mb-4">
            <TextReveal text="Engineering Domains" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="We Cover." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="body-lg max-w-lg text-slate-600">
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
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center text-center group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold font-mono text-base mb-3 transition-transform duration-300 group-hover:scale-110 shadow-xs"
                style={{
                  backgroundColor: `${domain.color}15`,
                  color: domain.color,
                  border: `1px solid ${domain.color}30`,
                }}
              >
                {domain.abbr}
              </div>
              <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                {domain.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
