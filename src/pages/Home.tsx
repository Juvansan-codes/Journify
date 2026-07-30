import { Hero } from '../sections/Hero';
import { TrustedBy } from '../sections/TrustedBy';
import { Services } from '../sections/Services';
import { Jobs } from '../sections/Jobs';
import { AIMatch } from '../sections/AIMatch';
import { WhyJournify } from '../sections/WhyJournify';
import { Process } from '../sections/Process';
import { Projects } from '../sections/Projects';
import { TechStack } from '../sections/TechStack';
import { Testimonials } from '../sections/Testimonials';
import { Stats } from '../sections/Stats';
import { SecurityTrust } from '../sections/SecurityTrust';
import { FinalCTA } from '../sections/FinalCTA';

export function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <Jobs />
      <AIMatch />
      <WhyJournify />
      <Process />
      <Projects />
      <TechStack />
      <Testimonials />
      <SecurityTrust />
      <Stats />
      <FinalCTA />
    </>
  );
}
