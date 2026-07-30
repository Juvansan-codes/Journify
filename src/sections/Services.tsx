import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, FileText, Code2, BookOpen, Presentation, ShieldCheck } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const services = [
  {
    icon: <Code2 className="w-6 h-6 text-blue-600" />,
    badge: 'Most Popular',
    title: 'Project Implementation',
    tagline: 'Final Year & Mini Projects',
    desc: 'Complete project implementation with working source code, documentation, synopsis, PPT and full viva support for engineering students.',
    features: ['Complete Source Code', 'Full Documentation & Synopsis', 'Editable PPT Included', 'Viva Preparation Support'],
    ctaText: 'Get Project Help',
  },
  {
    icon: <FileText className="w-6 h-6 text-cyan-600" />,
    badge: 'IEEE / Springer',
    title: 'Conference Papers',
    tagline: 'Research Paper Writing',
    desc: 'IEEE and Springer formatted research papers written by PhD scholars with guaranteed methodology and plagiarism-free content.',
    features: ['IEEE / Springer Format', 'Abstract & Methodology', 'Plagiarism Report Included', 'Revision & Review Support'],
    ctaText: 'Order Paper',
  },
  {
    icon: <BookOpen className="w-6 h-6 text-emerald-600" />,
    badge: 'Scopus / SCI',
    title: 'Journal Papers',
    tagline: 'Indexed Publication Support',
    desc: 'Scopus and SCI indexed journal papers crafted with strong research methodologies, empirical results, and verified citations.',
    features: ['Scopus & SCI Indexing', 'Deep Experimental Results', '100% Plagiarism Free', 'Formatting & Citations'],
    ctaText: 'Journal Support',
  },
  {
    icon: <Presentation className="w-6 h-6 text-amber-600" />,
    badge: 'Viva Ready',
    title: 'PPT Presentation',
    tagline: 'Professional Slide Design',
    desc: 'Custom designed academic presentation slides with visual charts, flowcharts, architecture diagrams, speaker notes, and editable PPTX.',
    features: ['Up to 20 Custom Slides', 'Diagrams & Flowcharts', 'Speaker Notes Included', 'Editable PPTX File'],
    ctaText: 'Get PPT Slides',
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    badge: 'Turnitin Safe',
    title: 'Plagiarism Removal',
    tagline: '& AI Content Humanizing',
    desc: 'Turnitin-safe content rewriting, AI humanizing, and plagiarism reduction with official Turnitin similarity report included.',
    features: ['Turnitin Report Provided', 'AI Humanizing Included', 'Under 5% Plagiarism Target', '24-Hour Express Delivery'],
    ctaText: 'Fix Plagiarism',
  },
];

export function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-slate-100/70 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span className="label-mono text-blue-700 text-xs">WHAT WE DO</span>
            </div>
          </Reveal>
          
          <div className="heading-xl text-slate-900 mb-6">
            <TextReveal text="Academic Services" delay={0.1} />
            <br />
            <span className="gradient-text">
              <TextReveal text="Built For Success." delay={0.25} />
            </span>
          </div>

          <Reveal delay={0.4}>
            <p className="body-lg max-w-xl text-slate-600">
              From coding your final year project to writing IEEE papers and eliminating plagiarism — we deliver end-to-end support for engineering students.
            </p>
          </Reveal>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden">
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-xs">
                    {service.icon}
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    {service.badge}
                  </span>
                </div>

                {/* Service Titles */}
                <h3 className="text-xl font-extrabold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-mono text-cyan-700 uppercase tracking-wider mb-4 font-medium">
                  {service.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6 flex-1">
                  {service.desc}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-8 pt-4 border-t border-slate-100">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* WhatsApp Action CTA */}
                <a
                  href="https://wa.me/917904203916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 border border-slate-800 hover:bg-emerald-600 text-white text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover/btn:text-white transition-colors" />
                  <span>{service.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
