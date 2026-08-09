import { Reveal } from '../components/animations/Reveal';
import { StatCounter } from '../components/ui/StatCounter';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 200, suffix: '+', label: 'IEEE & Journal Papers' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { value: 2, suffix: ' hrs', label: 'Response Time' },
];

export function Stats() {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];
  return (
    <section className="py-20 bg-black border-b-8 border-white relative overflow-hidden">
      <div className="container-wide">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`${bgColors[i % bgColors.length]} p-8 border-2 border-white brutal-shadow text-center hover:-translate-y-2 hover:translate-x-2 transition-transform`}>
                <StatCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
