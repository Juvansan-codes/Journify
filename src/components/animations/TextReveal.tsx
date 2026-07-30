import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function TextReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.035,
  tag = 'span',
}: TextRevealProps) {
  const words = text.split(' ');
  const Tag = tag;

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="inline"
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom"
            style={{ marginRight: '0.28em' }}
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: {
                  y: '105%',
                  rotateX: 20,
                },
                visible: {
                  y: 0,
                  rotateX: 0,
                  transition: {
                    duration: 0.7,
                    delay: delay + i * stagger,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
