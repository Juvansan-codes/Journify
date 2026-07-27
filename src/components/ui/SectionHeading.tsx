import { FadeIn } from '../animations/FadeIn';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl mb-16 md:mb-20 ${alignment} ${className}`}>
      {label && (
        <FadeIn delay={0}>
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5">
            {label}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-extrabold text-text leading-[1.1] tracking-tight text-balance">
          {title}
        </h2>
      </FadeIn>
      {description && (
        <FadeIn delay={0.2}>
          <p className="mt-5 text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
