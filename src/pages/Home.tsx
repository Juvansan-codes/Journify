import { lazy } from 'react';
import { Hero } from '../sections/Hero';
import { TrustedBy } from '../sections/TrustedBy';
import { DeferUntilVisible } from '../components/perf/DeferUntilVisible';

/**
 * Only the hero and the trust strip are part of the initial bundle — they are
 * what the visitor actually sees on first paint. Everything below is split
 * into its own chunk and mounted as it approaches the viewport, which keeps
 * the animation-heavy sections off the critical path.
 *
 * `minHeight` reserves the section's approximate height so that mounting the
 * real content does not shift the page (CLS stays at 0).
 */
const Services = lazy(() => import('../sections/Services').then((m) => ({ default: m.Services })));
const Jobs = lazy(() => import('../sections/Jobs').then((m) => ({ default: m.Jobs })));
const AIMatch = lazy(() => import('../sections/AIMatch').then((m) => ({ default: m.AIMatch })));
const WhyJournify = lazy(() =>
  import('../sections/WhyJournify').then((m) => ({ default: m.WhyJournify })),
);
const Process = lazy(() => import('../sections/Process').then((m) => ({ default: m.Process })));
const Projects = lazy(() => import('../sections/Projects').then((m) => ({ default: m.Projects })));
const TechStack = lazy(() =>
  import('../sections/TechStack').then((m) => ({ default: m.TechStack })),
);
const Testimonials = lazy(() =>
  import('../sections/Testimonials').then((m) => ({ default: m.Testimonials })),
);
const SecurityTrust = lazy(() =>
  import('../sections/SecurityTrust').then((m) => ({ default: m.SecurityTrust })),
);
const Stats = lazy(() => import('../sections/Stats').then((m) => ({ default: m.Stats })));
const FinalCTA = lazy(() => import('../sections/FinalCTA').then((m) => ({ default: m.FinalCTA })));

export function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />

      <DeferUntilVisible minHeight={1200}>
        <Services />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={1100}>
        <Jobs />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={900}>
        <AIMatch />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={900}>
        <WhyJournify />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={900}>
        <Process />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={1000}>
        <Projects />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={700}>
        <TechStack />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={900}>
        <Testimonials />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={700}>
        <SecurityTrust />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={400}>
        <Stats />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight={600}>
        <FinalCTA />
      </DeferUntilVisible>
    </>
  );
}
