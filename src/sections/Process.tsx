import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';
import { Sparkles, MessageSquare, CheckCircle, PackageCheck, Headphones } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: <MessageSquare className="w-6 h-6 text-black" />,
    title: 'Choose Service',
    desc: 'Browse our academic packages and select the project implementation, IEEE paper, or PPT service you need.',
  },
  {
    num: '02',
    icon: <Headphones className="w-6 h-6 text-black" />,
    title: 'Discuss on WhatsApp',
    desc: 'We connect with you within 2 hours to discuss your domain, abstract, tech stack, and submission deadlines.',
  },
  {
    num: '03',
    icon: <PackageCheck className="w-6 h-6 text-black" />,
    title: 'We Deliver',
    desc: 'Our experts build your complete project, write papers, and deliver source code, documentation, and PPT on time.',
  },
  {
    num: '04',
    icon: <CheckCircle className="w-6 h-6 text-black" />,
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
  
  const bgColors = ['bg-accent-cyan', 'bg-accent-yellow', 'bg-accent-pink', 'bg-white'];

  return (
    <section className="py-28 md:py-36 bg-accent-yellow border-b-[6px] border-black relative overflow-hidden">
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-16 md:mb-24 bg-white p-6 md:p-12 rounded-xl border-2 border-black brutal-shadow">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-pink text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
              <Sparkles className="w-5 h-5 text-black" />
              <span>HOW IT WORKS</span>
            </div>
          </Reveal>

          <div className="heading-xl text-black mb-8 uppercase">
            <TextReveal text="Simple 4-Step" delay={0.1} />
            <br />
            <span className="bg-accent-cyan px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="Delivery Process." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="text-xl md:text-2xl font-bold text-black border-t-4 border-black pt-6 uppercase">
              No complex registrations or advance payments required. Getting your project done right takes just a few simple steps.
            </p>
          </Reveal>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          {/* Connecting Progress Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-4 bg-white border-y-4 border-black -translate-y-2 z-0">
            <motion.div
              className="h-full bg-black"
              style={{ width: lineWidth }}
            />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`bg-white rounded-xl border-2 border-black brutal-shadow p-8 flex flex-col justify-between group hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-4xl font-black font-mono text-black group-hover:text-accent-pink transition-colors">
                      {step.num}
                    </span>
                    <div className={`w-14 h-14 ${bgColors[i % bgColors.length]} border-2 border-black flex items-center justify-center brutal-shadow-sm`}>
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-black uppercase mb-4 leading-tight">
                    {step.title}
                  </h3>

                  <p className="text-base font-bold text-black leading-relaxed border-t-4 border-black pt-6">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t-4 border-black flex items-center gap-3 text-sm font-black uppercase text-black tracking-widest">
                  <span className="w-4 h-4 bg-black" />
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
