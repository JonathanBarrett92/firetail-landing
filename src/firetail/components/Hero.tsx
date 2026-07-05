import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EU_AI_ACT_URL } from '../content';
import { ButtonLink } from './ui/ButtonLink';
import { Reveal } from './ui/Reveal';
import { SecurityConsole } from './console/SecurityConsole';

interface HeroProps {
  /** Toggles the dot-grid + accent glow backdrop. */
  gridBackdrop?: boolean;
  /** Starts/stops the console's live tickers. */
  liveData?: boolean;
}

/** Hero: badge, headline, CTAs and the live "AI Security Console" dashboard. */
export function Hero({ gridBackdrop = true, liveData = true }: HeroProps) {
  return (
    <section id="top" className="relative scroll-mt-20 pb-[72px] pt-[84px]">
      {gridBackdrop && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_center,rgba(255,255,255,.055)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_60%_at_72%_8%,#000,transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[120px] right-0 h-[480px] w-[600px] blur-[20px] [background:radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_22%,transparent),transparent)] motion-safe:animate-glow"
          />
        </>
      )}

      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6">
        <Reveal className="min-w-0 flex-[1_1_440px]">
          <a
            href={EU_AI_ACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[9px] rounded-full border border-white/12 bg-white/3 py-1.5 pl-2.5 pr-[13px] text-[13px] text-[#D4D4D8] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-accent/45 hover:bg-white/6"
          >
            <span className="size-[7px] rounded-full bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] motion-safe:animate-pulse-dot" />
            <span>
              Are you <strong className="font-semibold text-ink">EU AI Act ready?</strong>
            </span>
            <ArrowUpRight size={13} strokeWidth={2} className="flex-none text-muted" />
          </a>

          <h1 className="mt-6 text-[clamp(40px,6vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink [text-wrap:balance]">
            Complete AI visibility.
            <br />
            <span className="text-accent">In 15 minutes.</span>
          </h1>

          <p className="mt-[22px] max-w-[540px] text-[19px] leading-relaxed text-body">
            Discover all of your shadow AI now. Don't let a lack of visibility slow down AI
            adoption. FireTail is an easy-to-deploy AI security &amp; governance platform that
            allows you to see and secure AI usage across all of your environments.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#cta">
              Schedule a demo
              <ArrowRight size={16} strokeWidth={2.2} />
            </ButtonLink>
            <ButtonLink href="#" variant="ghost">
              Start free trial
            </ButtonLink>
          </div>

          <div className="mt-[22px] font-mono text-xs tracking-[0.04em] text-muted">
            14-DAY FREE TRIAL · FULL COVERAGE · ENTIRE ORG RISK ASSESSED
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0 flex-[1_1_440px] max-md:hidden">
          <SecurityConsole live={liveData} />
        </Reveal>
      </div>
    </section>
  );
}
