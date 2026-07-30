import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, HelpCircle } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const faqs = [
  {
    question: 'Where can I buy final year project implementation in India?',
    answer: 'You can get complete final year project implementation at Journify Technologies. We provide full source code, detailed documentation, synopsis, presentation slides, and viva voice preparation support for engineering students across India.',
  },
  {
    question: 'How do I order a mini project for engineering semesters?',
    answer: 'Ordering a mini project is simple. Click the WhatsApp button on any service card, chat directly with our technical team, share your syllabus or idea, and get your complete code delivered on schedule.',
  },
  {
    question: 'Where can I get IEEE or Springer conference paper writing assistance?',
    answer: 'Journify Technologies provides professional conference paper writing formatted in strict IEEE or Springer layouts. Our papers are authored by PhD scholars with 100% original methodologies and Turnitin plagiarism reports.',
  },
  {
    question: 'Can I get support for Scopus & SCI indexed journal publication?',
    answer: 'Yes! We assist with Scopus and SCI indexed journal paper writing, empirical result generation, architecture diagrams, citations, and journal submission support.',
  },
  {
    question: 'Is your project implementation service confidential & safe?',
    answer: '100% Yes. All student details, source code, dataset files, and research papers remain strictly confidential. We never share or resell your project work to third parties.',
  },
  {
    question: 'Which engineering domains and technologies do you cover?',
    answer: 'We cover all major CS/IT/ECE domains: Machine Learning, Deep Learning, AI, IoT, Web Development (React/Node/Python), Android, Blockchain, Cloud Computing, Cybersecurity, Data Science, NLP, and Computer Vision.',
  },
];

export function Projects() {
  return (
    <section id="faq" className="py-28 md:py-36 bg-slate-50 relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-6 shadow-xs">
                <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                <span className="label-mono text-blue-700 text-xs">FREQUENTLY ASKED QUESTIONS</span>
              </div>
            </Reveal>
            <div className="heading-xl text-slate-900">
              <TextReveal text="Have Questions?" delay={0.1} />
              <br />
              <span className="gradient-text">
                <TextReveal text="We Have Answers." delay={0.25} />
              </span>
            </div>
          </div>

          <Reveal delay={0.3}>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm border border-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Us on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Reveal>
        </div>

        {/* FAQ Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <div className="bg-white rounded-3xl p-7 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-7 h-7 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-xs font-mono font-bold text-blue-700">
                      0{i + 1}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {faq.question}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pl-10">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
