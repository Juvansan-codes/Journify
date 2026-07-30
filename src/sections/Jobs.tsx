import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, Building2 } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const jobs = [
  {
    title: 'Software Engineer (Fresher)',
    company: 'Leading Tech MNC',
    dept: 'Engineering',
    location: 'Bengaluru / Remote',
    level: '0-1 Yrs Exp',
    type: 'Full-time',
    desc: 'Develop modern web applications, write backend REST APIs, and work with React, Node.js and PostgreSQL.',
  },
  {
    title: 'Data Analyst Associate',
    company: 'Analytics Firm',
    dept: 'Data Science',
    location: 'Chennai / Hybrid',
    level: 'Fresh Graduates',
    type: 'Full-time',
    desc: 'Analyze business datasets, build interactive dashboards with PowerBI/Tableau, and execute SQL queries.',
  },
  {
    title: 'Python Developer Trainee',
    company: 'AI Product Startup',
    dept: 'Backend',
    location: 'Remote',
    level: '2024 / 2025 Passouts',
    type: 'Full-time',
    desc: 'Build scalable Python web services using Django/FastAPI and integrate machine learning API endpoints.',
  },
  {
    title: 'UI/UX Design Intern / Junior',
    company: 'Digital Agency',
    dept: 'Product Design',
    location: 'Coimbatore / Remote',
    level: 'Fresher',
    type: 'Full-time',
    desc: 'Design intuitive interfaces, create Figma visual prototypes, and collaborate with engineering teams.',
  },
];

export function Jobs() {
  return (
    <section id="jobs" className="py-28 md:py-36 bg-slate-50 relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 mb-6 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                <span className="label-mono text-cyan-700 text-xs">CAREER OPPORTUNITIES</span>
              </div>
            </Reveal>
            <div className="heading-xl text-slate-900">
              <TextReveal text="IT Fresher Jobs" delay={0.1} />
              <br />
              <span className="gradient-text">
                <TextReveal text="Across India." delay={0.25} />
              </span>
            </div>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-xs font-medium">
                Real-Time Listings Updated Daily
              </span>
            </div>
          </Reveal>
        </div>

        {/* Job Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between group">
                <div>
                  {/* Top Metadata */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-mono font-semibold text-blue-600 uppercase tracking-wider block mb-1">
                        {job.dept}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 shadow-xs">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Company & Location Badges */}
                  <div className="flex flex-wrap items-center gap-3 mb-5 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                      {job.location}
                    </span>
                  </div>

                  {/* Job Description */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {job.desc}
                  </p>
                </div>

                {/* Bottom Tags & Apply Link */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 font-medium">
                      {job.level}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-medium">
                      {job.type}
                    </span>
                  </div>

                  <a
                    href="https://wa.me/917904203916?text=Hi%20Journify,%20I%20am%20interested%20in%20IT%20Fresher%20Job%20opportunities"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1"
                  >
                    <span>Apply via WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
