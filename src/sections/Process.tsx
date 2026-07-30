import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Sparkles, MessageSquare, CheckCircle, PackageCheck, Headphones } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: <MessageSquare className="w-5 h-5 text-blue-600" />,
    title: 'Choose Service',
    desc: 'Browse our academic packages and select the project implementation, IEEE paper, or PPT service you need.',
  },
  {
    num: '02',
    icon: <Headphones className="w-5 h-5 text-cyan-600" />,
    title: 'Discuss on WhatsApp',
    desc: 'We connect with you within 2 hours to discuss your domain, abstract, tech stack, and submission deadlines.',
  },
  {
    num: '03',
    icon: <PackageCheck className="w-5 h-5 text-blue-600" />,
    title: 'We Deliver',
    desc: 'Our experts build your complete project, write papers, and deliver source code, documentation, and PPT on time.',
  },
  {
    num: '04',
    icon: <CheckCircle className="w-5 h-5 text-emerald-600" />,
    title: 'Full Viva Support',
    desc: 'We stay with you through oral viva preparation, teacher revisions, and code walkthroughs until final approval.',
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineWidth = useTransform(scrollYProgress, [0.15, 0.8], ['0%', '100%']);

  return (
    <section className="py-28 md:py-36 bg-slate-50 relative overflow-hidden">
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span className="label-mono text-cyan-700 text-xs">HOW IT WORKS</span>
            </div>
          </Reveal>

          <div className="heading-xl text-slate-900 mb-4">
            <TextReveal text="Simple 4-Step" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="Delivery Process." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="body-lg max-w-lg text-slate-600">
              No complex registrations or advance payments required. Getting your project done right takes just a few simple steps.
            </p>
          </Reveal>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          {/* Connecting Progress Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-6 z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500"
              style={{ width: lineWidth }}
            />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-3xl p-7 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black font-mono text-slate-300 group-hover:text-blue-600 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs">
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] font-mono text-slate-500 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>Step {i + 1} of 4</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
