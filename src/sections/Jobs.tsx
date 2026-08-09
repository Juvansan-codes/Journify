import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, Building2, SearchX } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { JobFilters } from '../components/ui/JobFilters';
import { useJobFilters } from '../hooks/useJobFilters';
import { jobs } from '../data/jobs';

export function Jobs() {
  const { filters, facets, results, activeFilterCount, isStale, setQuery, setFacet, clearAll } =
    useJobFilters(jobs);

  return (
    <section id="jobs" className="py-28 md:py-36 bg-white border-b-[6px] border-black relative overflow-hidden">
      {/* Harsh background stripes */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #94A3B8 0, #94A3B8 1px, transparent 1px, transparent 12px)' }} />

      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 bg-white rounded-xl border-2 border-black brutal-shadow p-6 md:p-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-cyan text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
                <Sparkles aria-hidden="true" className="w-5 h-5 text-black" />
                <span>CAREER OPPORTUNITIES</span>
              </div>
            </Reveal>
            <h2 className="heading-xl text-black uppercase">
              <TextReveal text="IT Fresher Jobs" delay={0.1} />
              <br />
              <span className="bg-accent-yellow px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
                <TextReveal text="Across India." delay={0.25} />
              </span>
            </h2>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-3">
              <span className="text-sm font-black uppercase text-black bg-accent-pink border-2 border-black px-6 py-3 brutal-shadow-sm">
                Real-Time Listings
              </span>
            </div>
          </Reveal>
        </div>

        <JobFilters
          filters={filters}
          facets={facets}
          activeFilterCount={activeFilterCount}
          onQueryChange={setQuery}
          onFacetChange={setFacet}
          onClear={clearAll}
        />

        {/*
          Announced politely so screen-reader users learn the list changed after
          typing or toggling a facet — a purely visual count would leave them
          with no feedback at all.
        */}
        <p
          role="status"
          aria-live="polite"
          className={`label-mono mb-8 transition-opacity ${isStale ? 'opacity-50' : 'opacity-100'}`}
        >
          {results.length === 0
            ? 'No matching roles'
            : `Showing ${results.length} of ${jobs.length} roles`}
        </p>

        {results.length === 0 ? (
          <div className="bg-white border-4 border-black brutal-shadow p-10 md:p-16 text-center">
            <div aria-hidden="true" className="w-16 h-16 mx-auto mb-6 bg-accent-yellow border-4 border-black brutal-shadow-sm flex items-center justify-center">
              <SearchX className="w-8 h-8 text-black" />
            </div>
            <h3 className="heading-md mb-4 uppercase">No roles match those filters</h3>
            <p className="text-base font-bold text-black mb-8 max-w-md mx-auto">
              Try widening your search, or clear the filters to see every open position.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="px-8 py-4 bg-accent-cyan border-4 border-black text-black font-black uppercase tracking-widest brutal-shadow brutal-hover cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <ul className="grid md:grid-cols-2 gap-8 list-none p-0 m-0">
            {results.map((job, i) => (
              <motion.li
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: Math.min(i, 3) * 0.08, duration: 0.6 }}
              >
                <div className="bg-white rounded-xl border-2 border-black brutal-shadow p-8 h-full flex flex-col justify-between hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all">
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <span className="text-xs font-black text-black bg-accent-yellow border-2 border-black px-3 py-1 uppercase tracking-widest block mb-4 w-max">
                          {job.department}
                        </span>
                        <h3 className="text-2xl font-black text-black uppercase leading-tight mb-4">
                          {job.title}
                        </h3>
                      </div>
                      <div aria-hidden="true" className="w-12 h-12 border-2 border-black bg-black text-white flex items-center justify-center brutal-shadow-sm flex-shrink-0">
                        <ArrowUpRight className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-black font-bold uppercase">
                      <span className="flex items-center gap-2 bg-white px-4 py-2 border-2 border-black">
                        <Building2 aria-hidden="true" className="w-4 h-4 text-black" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-2 bg-white px-4 py-2 border-2 border-black">
                        <MapPin aria-hidden="true" className="w-4 h-4 text-black" />
                        {job.location}
                      </span>
                    </div>

                    <p className="text-base font-bold text-black leading-relaxed mb-8 border-t-2 border-black pt-6">
                      {job.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t-2 border-black gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-black uppercase text-black bg-accent-cyan border-2 border-black px-3 py-1">
                        {job.experience}
                      </span>
                      <span className="text-xs font-black uppercase text-black bg-accent-pink border-2 border-black px-3 py-1">
                        {job.type}
                      </span>
                    </div>

                    <a
                      href={`https://wa.me/917904203916?text=${encodeURIComponent(
                        `Hi Journify, I am interested in the ${job.title} role at ${job.company}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-black uppercase text-black hover:bg-black hover:text-white px-4 py-2 border-2 border-black transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Apply Now</span>
                      <span className="sr-only">for {job.title}, opens WhatsApp in a new tab</span>
                      <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
