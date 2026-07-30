import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { TextReveal } from '../components/animations/TextReveal';
import { Reveal } from '../components/animations/Reveal';

const faqs = [
  {
    question: 'Where can I buy final year project implementation in India?',
    answer: 'You can buy final year project implementation at Journify. We provide complete implementation with source code, documentation, synopsis, PPT and viva support for engineering students across India.',
  },
  {
    question: 'How to buy mini project for engineering students?',
    answer: 'Click Apply Now, WhatsApp opens automatically, our team discusses your requirements and delivers your complete mini project with source code and documentation.',
  },
  {
    question: 'Where to buy conference paper writing service?',
    answer: 'Journify provides conference paper writing service in IEEE and Springer format for engineering students across Tamil Nadu and all over India.',
  },
  {
    question: 'How to buy Scopus journal paper?',
    answer: 'You can buy Scopus indexed journal paper writing service at Journify. Our service includes full paper writing, abstract, results, references and plagiarism-free guarantee.',
  },
  {
    question: 'Is buying project implementation safe?',
    answer: 'Yes. Journify provides fully confidential academic assistance. Your project details, source code and paper content are never shared with anyone. We serve 500+ students with 98% satisfaction rate.',
  },
  {
    question: 'Which domains are covered?',
    answer: 'We cover all engineering domains — Machine Learning, Deep Learning, AI, IoT, Web Development, Android, Blockchain, Cloud Computing, Cybersecurity, Data Science, Computer Vision, NLP and more.',
  },
];

export function Projects() {
  return (
    <section id="faq" className="py-32 md:py-44 bg-cream">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 md:mb-28">
          <div className="max-w-2xl">
            <Reveal>
              <span className="label-mono mb-6 block">Questions?</span>
            </Reveal>
            <div className="heading-xl text-ink">
              <TextReveal text="Frequently asked" delay={0.1} />
              <br />
              <TextReveal text="questions." delay={0.25} />
            </div>
          </div>
          <Reveal delay={0.3}>
            <a
              href="https://wa.me/917904203916"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Still have questions? WhatsApp us
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Reveal>
        </div>

        {/* FAQ cards */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-card rounded-2xl border border-white/[0.08] hover:border-accent/40 transition-all duration-500 overflow-hidden"
            >
              <div className="p-8 md:p-10">
                <div className="flex items-start gap-4">
                  <span className="label-mono-muted text-[11px] mt-1 flex-shrink-0">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold text-ink mb-3 group-hover:text-accent transition-colors duration-400">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
