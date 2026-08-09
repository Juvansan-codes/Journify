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
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];

  return (
    <section className="py-28 md:py-36 bg-white border-b-[6px] border-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="container-wide mb-16 relative z-10">
        <Reveal>
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-pink text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
            <Sparkles className="w-5 h-5 text-black" />
            <span>STUDENT REVIEWS</span>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 bg-white p-6 md:p-12 rounded-xl border-2 border-black brutal-shadow">
          <div className="heading-xl text-black max-w-2xl uppercase">
            <TextReveal text="What Students Say" delay={0.1} />
            <br />
            <span className="bg-accent-cyan px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="After Delivery." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.3}>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full md:w-auto gap-3 px-8 py-4 bg-black text-white text-base font-black uppercase rounded-xl border-2 border-black brutal-shadow hover:bg-white hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Join 500+ Happy Students</span>
            </a>
          </Reveal>
        </div>
      </div>

      {/* Marquee Container */}
      <div ref={containerRef} className="relative w-full py-12 border-y-[6px] border-black bg-accent-yellow">
        <motion.div
          className="flex gap-8 px-10"
          animate={isInView ? { x: [0, -1400] } : {}}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className={`bg-white p-8 w-[340px] sm:w-[420px] flex-shrink-0 rounded-xl border-2 border-black brutal-shadow flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
                  <div className="flex items-center gap-2">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-6 h-6 fill-black text-black" />
                    ))}
                  </div>
                  <div className={`w-12 h-12 ${bgColors[i % bgColors.length]} border-2 border-black flex items-center justify-center brutal-shadow-sm`}>
                    <Quote className="w-6 h-6 text-black" />
                  </div>
                </div>

                <p className="text-base font-bold text-black leading-relaxed mb-8 uppercase">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t-4 border-black">
                <div className={`w-14 h-14 border-2 border-black ${bgColors[(i+1) % bgColors.length]} flex items-center justify-center text-black text-lg font-black brutal-shadow-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-lg font-black text-black uppercase">{t.name}</p>
                  <p className="text-xs font-bold text-black uppercase bg-accent-cyan border-2 border-black px-2 py-1 mt-1 inline-block">{t.role} • {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
