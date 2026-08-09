import { Check } from 'lucide-react';

interface Step {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface ProgressTrackerProps {
  steps: Step[];
}

export function ProgressTracker({ steps }: ProgressTrackerProps) {
  return (
    <div className="w-full">
      <div className="relative flex justify-between">
        {/* Background line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0" />
        
        {/* Active progress line */}
        <div 
          className="absolute top-1/2 left-0 h-1 bg-black -translate-y-1/2 z-0 transition-all duration-500"
          style={{ 
            width: `${
              (steps.findIndex(s => s.status === 'current') !== -1 
                ? steps.findIndex(s => s.status === 'current') 
                : steps.length - 1) / (steps.length - 1) * 100
            }%` 
          }}
        />

        {steps.map((step, index) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center">
            <div 
              className={`
                w-10 h-10 flex items-center justify-center rounded-full border-2 font-black transition-colors duration-300
                ${step.status === 'completed' ? 'bg-accent-yellow border-black text-black' : ''}
                ${step.status === 'current' ? 'bg-white border-black text-black brutal-shadow-sm' : ''}
                ${step.status === 'upcoming' ? 'bg-white border-gray-300 text-gray-400' : ''}
              `}
            >
              {step.status === 'completed' ? (
                <Check className="w-5 h-5" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <span className={`
              mt-3 text-xs md:text-sm font-bold uppercase tracking-widest text-center
              ${step.status === 'upcoming' ? 'text-gray-400' : 'text-black'}
            `}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
