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
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];

  return (
    <section id="faq" className="py-28 md:py-36 bg-accent-cyan border-b-[6px] border-black relative overflow-hidden">
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16 bg-white rounded-xl border-2 border-black brutal-shadow p-6 md:p-12">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg border-2 border-black bg-accent-pink text-black brutal-shadow-sm mb-8 uppercase font-black tracking-widest text-sm">
                <HelpCircle className="w-5 h-5 text-black" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>
            </Reveal>
            <div className="heading-xl text-black uppercase">
              <TextReveal text="Have Questions?" delay={0.1} />
              <br />
              <span className="bg-accent-yellow px-4 inline-block border-2 border-black mt-4 brutal-shadow-sm">
                <TextReveal text="We Have Answers." delay={0.25} />
              </span>
            </div>
          </div>

          <Reveal delay={0.3}>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full md:w-auto gap-3 px-8 py-5 bg-black text-white text-base font-black uppercase rounded-xl border-2 border-black brutal-shadow hover:bg-white hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Ask on WhatsApp</span>
              <ArrowUpRight className="w-6 h-6" />
            </a>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <div className={`bg-white rounded-xl border-2 border-black brutal-shadow p-8 h-full flex flex-col justify-between hover:-translate-y-2 hover:translate-x-2 hover:shadow-[2px_2px_0_0_#000] transition-all`}>
                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <span className={`w-14 h-14 ${bgColors[i % bgColors.length]} border-2 border-black flex items-center justify-center text-xl font-black text-black brutal-shadow-sm flex-shrink-0`}>
                      0{i + 1}
                    </span>
                    <h3 className="text-xl font-black text-black uppercase leading-tight pt-2">
                      {faq.question}
                    </h3>
                  </div>
                  <p className="text-base font-bold text-black leading-relaxed border-t-4 border-black pt-6">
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
