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
    <div className={`max-w-4xl mb-16 md:mb-20 ${alignment} ${className}`}>
      {label && (
        <FadeIn delay={0}>
          <span className="inline-block font-mono text-sm font-black uppercase tracking-widest text-black border-2 border-black bg-accent-yellow px-4 py-2 brutal-shadow mb-6">
            {label}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="heading-xl">
          {title}
        </h2>
      </FadeIn>
      {description && (
        <FadeIn delay={0.2}>
          <p className="mt-6 text-xl font-bold text-black leading-relaxed max-w-3xl mx-auto border-t-4 border-black pt-6">
            {description}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
