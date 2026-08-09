import { useCountUp } from '../../hooks/useCountUp';

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
}

export function StatCounter({ value, suffix, label }: StatCounterProps) {
  const { ref, display } = useCountUp({ end: value, suffix, duration: 2500 });

  return (
    <div ref={ref} className="text-center md:text-left bg-white rounded-xl border-2 border-black brutal-shadow p-6">
      <div className="heading-xl text-black tracking-tighter">
        {display}
      </div>
      <div className="font-mono text-sm font-black uppercase tracking-widest text-black bg-accent-cyan border-2 border-black inline-block px-3 py-1 mt-4">
        {label}
      </div>
    </div>
  );
}
