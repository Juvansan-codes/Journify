import { motion } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Code2 } from 'lucide-react';

const domains = [
  { name: 'Machine Learning', abbr: 'ML' },
  { name: 'Deep Learning', abbr: 'DL' },
  { name: 'Artificial Intelligence', abbr: 'AI' },
  { name: 'Internet of Things', abbr: 'IoT' },
  { name: 'Web Development', abbr: 'Web' },
  { name: 'Android / Mobile', abbr: 'App' },
  { name: 'Blockchain Tech', abbr: 'BC' },
  { name: 'Cloud Computing', abbr: 'CC' },
  { name: 'Cybersecurity', abbr: 'CS' },
  { name: 'Data Science', abbr: 'DS' },
  { name: 'Computer Vision', abbr: 'CV' },
  { name: 'NLP & LLMs', abbr: 'NLP' },
];

export function TechStack() {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];

  return (
    <section className="py-28 md:py-36 bg-accent-cyan border-b-[6px] border-black relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="max-w-4xl mb-16 md:mb-24 bg-white p-6 md:p-12 rounded-xl border-2 border-black brutal-shadow">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-pink text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
              <Code2 className="w-5 h-5 text-black" />
              <span>TECHNICAL EXPERTISE</span>
            </div>
          </Reveal>
          
          <div className="heading-xl text-black mb-8 uppercase">
            <TextReveal text="Engineering Domains" delay={0.1} />
            <br />
            <span className="bg-accent-yellow px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="We Cover." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="text-xl md:text-2xl font-bold text-black border-t-4 border-black pt-6 uppercase">
              Our engineering team builds final year projects and writes research papers across all modern computer science and electronics domains.
            </p>
          </Reveal>
        </div>

        {/* Domain Badge Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
              className={`bg-white p-6 rounded-xl border-2 border-black brutal-shadow hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all cursor-pointer flex flex-col items-center text-center group`}
            >
              <div
                className={`w-16 h-16 ${bgColors[i % bgColors.length]} border-2 border-black flex items-center justify-center font-black font-mono text-xl mb-4 group-hover:scale-110 transition-transform brutal-shadow-sm`}
              >
                {domain.abbr}
              </div>
              <span className="text-sm font-black uppercase text-black leading-tight">
                {domain.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
