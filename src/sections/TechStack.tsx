import { motion } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';

const techs = [
  { name: 'React', abbr: 'Re', color: '#61DAFB' },
  { name: 'TypeScript', abbr: 'Ts', color: '#3178C6' },
  { name: 'Node.js', abbr: 'No', color: '#339933' },
  { name: 'Python', abbr: 'Py', color: '#3776AB' },
  { name: 'FastAPI', abbr: 'Fa', color: '#009688' },
  { name: 'Next.js', abbr: 'Nx', color: '#FFFFFF' },
  { name: 'Docker', abbr: 'Dk', color: '#2496ED' },
  { name: 'AWS', abbr: 'Aw', color: '#FF9900' },
  { name: 'PostgreSQL', abbr: 'Pg', color: '#4169E1' },
  { name: 'MongoDB', abbr: 'Mg', color: '#47A248' },
  { name: 'TensorFlow', abbr: 'Tf', color: '#FF6F00' },
  { name: 'Kubernetes', abbr: 'K8', color: '#326CE5' },
];

export function TechStack() {
  return (
    <section className="py-32 md:py-44 bg-surface">
      <div className="container-wide">
        <div className="max-w-2xl mb-16 md:mb-24">
          <Reveal>
            <span className="label-mono mb-6 block">Technology</span>
          </Reveal>
          <div className="heading-xl text-ink">
            <TextReveal text="Built with the" delay={0.1} />
            <br />
            <TextReveal text="tools that matter." delay={0.25} />
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-5">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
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
                  backgroundColor: `${tech.color}15`,
                  color: tech.color,
                }}
              >
                {tech.abbr}
              </div>
              <span className="text-xs font-medium text-muted group-hover:text-ink transition-colors duration-300">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
