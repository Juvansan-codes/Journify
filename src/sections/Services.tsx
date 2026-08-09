import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, FileText, Code2, BookOpen, Presentation, ShieldCheck } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const services = [
  {
    icon: <Code2 className="w-8 h-8 text-black" />,
    badge: 'Most Popular',
    title: 'Project Implementation',
    tagline: 'Final Year & Mini Projects',
    desc: 'Complete project implementation with working source code, documentation, synopsis, PPT and full viva support for engineering students.',
    features: ['Complete Source Code', 'Full Documentation & Synopsis', 'Editable PPT Included', 'Viva Preparation Support'],
    ctaText: 'Get Project Help',
  },
  {
    icon: <FileText className="w-8 h-8 text-black" />,
    badge: 'IEEE / Springer',
    title: 'Conference Papers',
    tagline: 'Research Paper Writing',
    desc: 'IEEE and Springer formatted research papers written by PhD scholars with guaranteed methodology and plagiarism-free content.',
    features: ['IEEE / Springer Format', 'Abstract & Methodology', 'Plagiarism Report Included', 'Revision & Review Support'],
    ctaText: 'Order Paper',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-black" />,
    badge: 'Scopus / SCI',
    title: 'Journal Papers',
    tagline: 'Indexed Publication Support',
    desc: 'Scopus and SCI indexed journal papers crafted with strong research methodologies, empirical results, and verified citations.',
    features: ['Scopus & SCI Indexing', 'Deep Experimental Results', '100% Plagiarism Free', 'Formatting & Citations'],
    ctaText: 'Journal Support',
  },
  {
    icon: <Presentation className="w-8 h-8 text-black" />,
    badge: 'Viva Ready',
    title: 'PPT Presentation',
    tagline: 'Professional Slide Design',
    desc: 'Custom designed academic presentation slides with visual charts, flowcharts, architecture diagrams, speaker notes, and editable PPTX.',
    features: ['Up to 20 Custom Slides', 'Diagrams & Flowcharts', 'Speaker Notes Included', 'Editable PPTX File'],
    ctaText: 'Get PPT Slides',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-black" />,
    badge: 'Turnitin Safe',
    title: 'Plagiarism Removal',
    tagline: '& AI Content Humanizing',
    desc: 'Turnitin-safe content rewriting, AI humanizing, and plagiarism reduction with official Turnitin similarity report included.',
    features: ['Turnitin Report Provided', 'AI Humanizing Included', 'Under 5% Plagiarism Target', '24-Hour Express Delivery'],
    ctaText: 'Fix Plagiarism',
  },
];

export function Services() {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white', 'bg-accent-yellow'];
  
  return (
    <section id="services" className="py-28 md:py-36 bg-white border-b-[6px] border-black relative overflow-hidden">
      {/* Brutalist Grid pattern */}
      <div className="absolute inset-0 opacity-100 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="container-wide relative z-10">
        <div className="max-w-4xl mb-16 md:mb-24 bg-white p-6 md:p-12 rounded-xl border-2 border-black brutal-shadow">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-pink text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
              <Sparkles className="w-5 h-5 text-black" />
              <span>WHAT WE DO</span>
            </div>
          </Reveal>
          
          <div className="heading-xl text-black mb-8 uppercase">
            <TextReveal text="Academic Services" delay={0.1} />
            <br />
            <span className="bg-accent-cyan px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
              <TextReveal text="Built For Success." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="text-xl md:text-2xl font-bold text-black border-t-4 border-black pt-6 uppercase">
              From coding your final year project to writing IEEE papers and eliminating plagiarism — we deliver end-to-end support for engineering students.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="h-full"
            >
              <div className={`bg-white rounded-xl border-2 border-black brutal-shadow p-8 flex flex-col h-full relative transition-transform hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000]`}>
                
                {/* Header: Icon & Badge */}
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 ${bgColors[i % bgColors.length]} rounded-xl border-2 border-black brutal-shadow-sm flex items-center justify-center`}>
                    {service.icon}
                  </div>
                  <span className="text-sm font-black uppercase text-black bg-white border-2 border-black px-4 py-2 brutal-shadow-sm">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-black mb-3 uppercase leading-tight">
                  {service.title}
                </h3>
                <p className="text-sm font-black uppercase text-black bg-accent-yellow inline-block px-2 border-2 border-black mb-6 self-start tracking-wider">
                  {service.tagline}
                </p>

                <p className="text-base font-bold text-black leading-relaxed mb-8 flex-1 border-t-4 border-black pt-6">
                  {service.desc}
                </p>

                <div className="space-y-4 mb-10">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-4 text-sm font-black uppercase text-black">
                      <div className="w-6 h-6 bg-accent-cyan border-2 border-black flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-black" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-black text-white text-base font-black uppercase rounded-xl border-2 border-black brutal-shadow hover:bg-accent-pink hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>{service.ctaText}</span>
                  <ArrowRight className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
