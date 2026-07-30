interface GradientOrbProps {
  className?: string;
  color1?: string;
  color2?: string;
  size?: string;
}

export function GradientOrb({
  className = '',
  color1 = 'rgba(249, 115, 22, 0.15)',
  color2 = 'rgba(234, 88, 12, 0.08)',
  size = '600px',
}: GradientOrbProps) {
  return (
    <div
      className={`absolute rounded-full blur-[120px] pointer-events-none animate-pulse-glow ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1} 0%, ${color2} 50%, transparent 70%)`,
      }}
    />
  );
}
