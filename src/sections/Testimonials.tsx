import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal } from '../components/animations/Reveal';
import { TextReveal } from '../components/animations/TextReveal';
import { Quote, Star, MessageCircle, Sparkles } from 'lucide-react';

const testimonials = [
  {
    quote: 'Got my CSE final year project completed perfectly on time. The team prepared me for viva with step-by-step code explanation!',
    name: 'Arun Kumar',
    role: 'B.E Computer Science',
    company: 'Anna University',
    initials: 'AK',
    rating: 5,
  },
  {
    quote: 'IEEE conference paper accepted on first attempt! Exceptional writing quality and 100% Turnitin clean report.',
    name: 'Priya Sundaram',
    role: 'M.Tech IT',
    company: 'VIT Vellore',
    initials: 'PS',
    rating: 5,
  },
  {
    quote: 'Plagiarism was reduced from 38% down to 3% within 24 hours. Super fast, professional and reliable team!',
    name: 'Rahul Mohan',
    role: 'B.Tech ECE',
    company: 'SRM Institute',
    initials: 'RM',
    rating: 5,
  },
  {
    quote: 'Scopus indexed journal paper accepted! The methodology and experimental results were top-notch.',
    name: 'Deepa Rajan',
    role: 'M.E Software Eng',
    company: 'PSG Tech',
    initials: 'DR',
    rating: 5,
  },
  {
    quote: 'Full Python source code, documentation and PPT slides delivered ahead of deadline. Very responsive on WhatsApp!',
    name: 'Karthik V.',
    role: 'B.E Information Tech',
    company: 'Sathyabama',
    initials: 'KV',
    rating: 5,
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <section className="py-28 md:py-36 bg-slate-100/70 relative overflow-hidden">
      <div className="container-wide mb-16">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="label-mono text-emerald-700 text-xs">STUDENT REVIEWS</span>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="heading-xl text-slate-900 max-w-2xl">
            <TextReveal text="What Students Say" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="After Delivery." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.3}>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm border border-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Join 500+ Happy Students</span>
            </a>
          </Reveal>
        </div>
      </div>

      {/* Marquee Container */}
      <div ref={containerRef} className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-slate-100 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-slate-100 to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 px-10"
          animate={isInView ? { x: [0, -900] } : {}}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="bg-white rounded-3xl p-7 w-[340px] sm:w-[420px] flex-shrink-0 border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-blue-500/20" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white text-xs font-bold shadow-xs">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-[11px] text-slate-500">{t.role} • {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
