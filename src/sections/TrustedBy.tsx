import { Reveal } from '../components/animations/Reveal';

const universities = [
  'Anna University', 'VIT', 'SRM', 'PSG Tech', 'Amrita', 'Sathyabama',
  'Saveetha', 'KCT', 'SKCET', 'KIT',
  'Anna University', 'VIT', 'SRM', 'PSG Tech', 'Amrita', 'Sathyabama',
  'Saveetha', 'KCT', 'SKCET', 'KIT',
];

export function TrustedBy() {
  return (
    <section className="py-14 border-y border-white/[0.08] bg-cream overflow-hidden">
      <Reveal>
        <p className="text-center label-mono-muted mb-8">Trusted by students from</p>
      </Reveal>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-cream to-transparent z-10" />
        <div className="flex gap-20 items-center animate-marquee">
          {universities.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-2xl font-bold text-white/20 hover:text-white/40 transition-colors whitespace-nowrap select-none flex-shrink-0"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
