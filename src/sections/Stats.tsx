import { Reveal } from '../components/animations/Reveal';
import { StatCounter } from '../components/ui/StatCounter';

const stats = [
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Global Clients' },
  { value: 99, suffix: '%', label: 'Satisfaction Rate' },
  { value: 24, suffix: '/7', label: 'Support Available' },
];

export function Stats() {
  return (
    <section className="py-32 md:py-44 bg-surface">
      <div className="container-wide">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {stats.map((stat) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
