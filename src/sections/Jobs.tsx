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
    <section id="jobs" className="py-28 md:py-36 bg-white border-b-[6px] border-black relative overflow-hidden">
      {/* Harsh background stripes */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #94A3B8 0, #94A3B8 1px, transparent 1px, transparent 12px)' }} />

      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 bg-white rounded-xl border-2 border-black brutal-shadow p-6 md:p-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-cyan text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
                <Sparkles className="w-5 h-5 text-black" />
                <span>CAREER OPPORTUNITIES</span>
              </div>
            </Reveal>
            <div className="heading-xl text-black uppercase">
              <TextReveal text="IT Fresher Jobs" delay={0.1} />
              <br />
              <span className="bg-accent-yellow px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
                <TextReveal text="Across India." delay={0.25} />
              </span>
            </div>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-3">
              <span className="text-sm font-black uppercase text-black bg-accent-pink border-2 border-black px-6 py-3 brutal-shadow-sm">
                Real-Time Listings
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {jobs.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <div className={`bg-white rounded-xl border-2 border-black brutal-shadow p-8 h-full flex flex-col justify-between hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all`}>
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-xs font-black text-black bg-accent-yellow border-2 border-black px-3 py-1 uppercase tracking-widest block mb-4 w-max">
                        {job.dept}
                      </span>
                      <h3 className="text-2xl font-black text-black uppercase leading-tight mb-4">
                        {job.title}
                      </h3>
                    </div>
                    <div className="w-12 h-12 border-2 border-black bg-black text-white flex items-center justify-center brutal-shadow-sm flex-shrink-0">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-black font-bold uppercase">
                    <span className="flex items-center gap-2 bg-white px-4 py-2 border-2 border-black">
                      <Building2 className="w-4 h-4 text-black" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-2 bg-white px-4 py-2 border-2 border-black">
                      <MapPin className="w-4 h-4 text-black" />
                      {job.location}
                    </span>
                  </div>

                  <p className="text-base font-bold text-black leading-relaxed mb-8 border-t-4 border-black pt-6">
                    {job.desc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t-4 border-black gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-black uppercase text-black bg-accent-cyan border-2 border-black px-3 py-1">
                      {job.level}
                    </span>
                    <span className="text-xs font-black uppercase text-black bg-accent-pink border-2 border-black px-3 py-1">
                      {job.type}
                    </span>
                  </div>

                  <a
                    href="https://wa.me/917904203916?text=Hi%20Journify,%20I%20am%20interested%20in%20IT%20Fresher%20Job%20opportunities"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-black uppercase text-black hover:bg-black hover:text-white px-4 py-2 border-2 border-black hover:border-black transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4" />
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
