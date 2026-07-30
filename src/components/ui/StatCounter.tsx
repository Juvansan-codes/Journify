import { useCountUp } from '../../hooks/useCountUp';

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
}

export function StatCounter({ value, suffix, label }: StatCounterProps) {
  const { ref, display } = useCountUp({ end: value, suffix, duration: 2500 });

  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="heading-display text-ink tracking-tighter">
        {display}
      </div>
      <div className="label-mono-muted mt-3">
        {label}
      </div>
    </div>
  );
}
