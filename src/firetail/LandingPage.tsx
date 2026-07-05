import type { CSSProperties } from 'react';
import { AWARDS, RESOURCES, TESTIMONIALS, WEBINAR_URL } from './content';
import { useCollapseOnScroll } from './hooks/useCollapseOnScroll';
import { AwardsMarquee } from './components/AwardsMarquee';
import { FeatureBento } from './components/FeatureBento';
import { FinalCTA } from './components/FinalCTA';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ResourceCenter } from './components/ResourceCenter';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { StakeholderTabs } from './components/StakeholderTabs';
import { Testimonials } from './components/Testimonials';
import { WebinarBanner } from './components/WebinarBanner';

export interface LandingPageProps {
  /**
   * Brand accent color. Every accent-tinted element on the page derives from
   * the `--color-accent` custom property, so the whole page re-themes from
   * this single value.
   */
  accent?: string;
  /** Start/stop the hero console's live tickers. */
  liveData?: boolean;
  /** Toggle the hero dot-grid + glow backdrop. */
  gridBackdrop?: boolean;
}

/**
 * FireTail marketing landing page — single long-scroll page assembled from
 * the section components in ./components. See the design handoff README for
 * the full spec this recreates.
 */
export function LandingPage({
  accent = '#F08805',
  liveData = true,
  gridBackdrop = true,
}: LandingPageProps) {
  const { sentinelRef, atTop } = useCollapseOnScroll();

  return (
    <div
      className="relative min-h-screen bg-canvas font-sans text-ink"
      style={{ '--color-accent': accent } as CSSProperties}
    >
      {/* 1px sentinel at the document top; drives the webinar banner collapse. */}
      <div ref={sentinelRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px" />

      <div className="sticky top-0 z-50">
        <SiteHeader />
        <WebinarBanner open={atTop} watchUrl={WEBINAR_URL} />
      </div>

      <main>
        <Hero gridBackdrop={gridBackdrop} liveData={liveData} />
        <AwardsMarquee awards={AWARDS} />
        <FeatureBento />
        <HowItWorks />
        <StakeholderTabs />
        <Testimonials items={TESTIMONIALS} />
        <ResourceCenter articles={RESOURCES} />
        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
