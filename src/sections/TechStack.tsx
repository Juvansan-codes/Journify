import { motion } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const domains = [
  { name: 'Machine Learning', abbr: 'ML', color: '#FF6F00' },
  { name: 'Deep Learning', abbr: 'DL', color: '#E91E63' },
  { name: 'Artificial Intelligence', abbr: 'AI', color: '#A855F7' },
  { name: 'IoT', abbr: 'IoT', color: '#00BCD4' },
  { name: 'Web Development', abbr: 'Web', color: '#61DAFB' },
  { name: 'Android', abbr: 'And', color: '#3DDC84' },
  { name: 'Blockchain', abbr: 'BC', color: '#F7931A' },
  { name: 'Cloud Computing', abbr: 'CC', color: '#4285F4' },
  { name: 'Cybersecurity', abbr: 'CS', color: '#FF5722' },
  { name: 'Data Science', abbr: 'DS', color: '#9C27B0' },
  { name: 'Computer Vision', abbr: 'CV', color: '#009688' },
  { name: 'NLP', abbr: 'NLP', color: '#3F51B5' },
];

export function TechStack() {
  return (
    <section className="py-32 md:py-44 bg-surface">
      <div className="container-wide">
        <div className="max-w-2xl mb-16 md:mb-24">
          <Reveal>
            <span className="label-mono mb-6 block">Domains We Cover</span>
          </Reveal>
          <div className="heading-xl text-ink">
            <TextReveal text="Project domains" delay={0.1} />
            <br />
            <TextReveal text="we specialize in." delay={0.25} />
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-5">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group flex flex-col items-center gap-3 py-6 md:py-8 rounded-2xl bg-card border border-white/[0.08] hover:border-accent/40 hover:shadow-[0_8px_32px_rgba(168,85,247,0.2)] transition-all duration-500 cursor-pointer"
            >
              <div
                className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-500"
                style={{
                  backgroundColor: `${domain.color}15`,
                  color: domain.color,
                }}
              >
                {domain.abbr}
              </div>
              <span className="text-xs font-medium text-muted group-hover:text-ink transition-colors duration-300 text-center px-1">
                {domain.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
