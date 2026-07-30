import { Reveal } from '../components/animations/Reveal';
import { GraduationCap } from 'lucide-react';

const universities = [
  'Anna University', 'VIT Vellore', 'SRM Kattankulathur', 'PSG Tech', 'Amrita Vishwa Vidyapeetham',
  'Sathyabama Institute', 'Saveetha Engineering', 'Kumaraguru College (KCT)', 'SKCET Coimbatore', 'KIT Coimbatore',
  'Anna University', 'VIT Vellore', 'SRM Kattankulathur', 'PSG Tech', 'Amrita Vishwa Vidyapeetham',
  'Sathyabama Institute', 'Saveetha Engineering', 'Kumaraguru College (KCT)', 'SKCET Coimbatore', 'KIT Coimbatore',
];

export function TrustedBy() {
  return (
    <section className="py-10 border-y border-slate-200 bg-white relative overflow-hidden">
      <Reveal>
        <div className="flex items-center justify-center gap-2 mb-6">
          <GraduationCap className="w-4 h-4 text-blue-600" />
          <p className="text-center label-mono text-blue-600 text-xs tracking-wider">
            TRUSTED BY STUDENTS ACROSS TOP UNIVERSITIES
          </p>
        </div>
      </Reveal>

      <div className="relative w-full">
        {/* Left & Right gradient blur overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 items-center animate-marquee">
          {universities.map((uni, i) => (
            <div
              key={`${uni}-${i}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-all duration-300 whitespace-nowrap select-none flex-shrink-0 shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              {uni}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
