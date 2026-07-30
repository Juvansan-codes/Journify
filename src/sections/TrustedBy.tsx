import { Reveal } from '../components/animations/Reveal';
import { GraduationCap } from 'lucide-react';

const universities = [
  'Anna University', 'VIT Vellore', 'SRM Kattankulathur', 'PSG Tech', 'Amrita Vishwa Vidyapeetham',
  'Sathyabama Institute', 'Saveetha Engineering', 'Kumaraguru College (KCT)', 'SKCET Coimbatore', 'KIT Coimbatore',
  'Anna University', 'VIT Vellore', 'SRM Kattankulathur', 'PSG Tech', 'Amrita Vishwa Vidyapeetham',
  'Sathyabama Institute', 'Saveetha Engineering', 'Kumaraguru College (KCT)', 'SKCET Coimbatore', 'KIT Coimbatore',
];

export function TrustedBy() {
  const bgColors = ['bg-accent-yellow', 'bg-accent-cyan', 'bg-accent-pink', 'bg-white'];
  return (
    <section className="py-12 border-b-8 border-black bg-white relative overflow-hidden">
      <Reveal>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <div className="w-12 h-12 bg-accent-cyan border-4 border-black flex items-center justify-center brutal-shadow-sm">
            <GraduationCap className="w-6 h-6 text-black" />
          </div>
          <p className="text-center text-black font-black uppercase tracking-widest text-sm bg-accent-pink border-4 border-black px-6 py-3 brutal-shadow-sm">
            TRUSTED BY STUDENTS ACROSS TOP UNIVERSITIES
          </p>
        </div>
      </Reveal>

      <div className="relative w-full border-y-8 border-black bg-black py-6">
        <div className="flex gap-6 items-center animate-marquee">
          {universities.map((uni, i) => (
            <div
              key={`${uni}-${i}`}
              className={`flex items-center gap-3 px-6 py-3 border-4 border-black font-black text-black uppercase whitespace-nowrap select-none flex-shrink-0 brutal-shadow-sm ${bgColors[i % bgColors.length]} hover:-translate-y-1 hover:translate-x-1 hover:shadow-none transition-all`}
            >
              <span className="w-3 h-3 bg-black border-2 border-white" />
              {uni}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
