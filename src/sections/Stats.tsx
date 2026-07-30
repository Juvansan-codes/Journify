import { Reveal } from '../components/animations/Reveal';
import { StatCounter } from '../components/ui/StatCounter';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 200, suffix: '+', label: 'IEEE & Journal Papers' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { value: 2, suffix: ' hrs', label: 'Response Time' },
];

export function Stats() {
  return (
    <section className="py-20 bg-white border-y border-slate-200 relative overflow-hidden">
      <div className="container-wide">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 text-center shadow-xs">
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
