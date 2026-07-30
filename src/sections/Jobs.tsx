import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Briefcase } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const jobs = [
  {
    title: 'Software Developer',
    dept: 'Engineering',
    location: 'Remote / India',
    level: 'Fresher',
    desc: 'Build full-stack applications using modern web technologies. Great opportunity for fresh graduates.',
  },
  {
    title: 'Data Analyst',
    dept: 'Data Science',
    location: 'Bengaluru',
    level: 'Fresher',
    desc: 'Analyze datasets, build dashboards and derive insights using Python, SQL and BI tools.',
  },
  {
    title: 'Python Developer',
    dept: 'Engineering',
    location: 'Remote',
    level: 'Fresher–Junior',
    desc: 'Develop backend services and automation scripts using Python, FastAPI and Django.',
  },
  {
    title: 'UI/UX Designer',
    dept: 'Design',
    location: 'Chennai',
    level: 'Fresher',
    desc: 'Design intuitive interfaces and user experiences for web and mobile applications.',
  },
];

export function Jobs() {
  return (
    <section id="jobs" className="py-32 md:py-44 bg-surface">
      <div className="container-wide">
        <div className="max-w-3xl mb-20">
          <Reveal>
            <span className="label-mono mb-6 block">IT Fresher Jobs</span>
          </Reveal>
          <div className="heading-xl text-ink">
            <TextReveal text="Find your first" delay={0.1} />
            <br />
            <TextReveal text="tech job in India." delay={0.25} />
          </div>
          <Reveal delay={0.4}>
            <p className="body-lg max-w-[460px] mt-6">
              Real-time job listings from top tech companies. Browse, filter and apply directly.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-card rounded-3xl p-8 md:p-10 cursor-pointer border border-white/[0.08] hover:border-accent/40 transition-colors duration-500 h-full flex flex-col"
              >
                {/* Top */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="label-mono text-[11px]">{job.dept}</span>
                    <span className="text-muted/30">·</span>
                    <span className="label-mono-muted text-[11px] flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {job.location}
                    </span>
                  </div>
                  <motion.div
                    className="w-10 h-10 rounded-full border border-white/[0.1] flex items-center justify-center text-muted group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-500"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="heading-md text-ink mb-3 group-hover:text-accent transition-colors duration-500">
                  {job.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                  {job.desc}
                </p>

                {/* Bottom */}
                <div className="flex items-center gap-3 mt-auto">
                  <span className="text-xs font-medium text-muted bg-surface px-3 py-1.5 rounded-full">{job.level}</span>
                  <span className="text-xs font-medium text-muted bg-surface px-3 py-1.5 rounded-full">Full-time</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
