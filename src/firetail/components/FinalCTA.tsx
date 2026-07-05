import { ArrowRight } from 'lucide-react';
import { ButtonLink } from './ui/ButtonLink';
import { Reveal } from './ui/Reveal';

/** Final centered CTA card with an accent-tinted border and animated glow. */
export function FinalCTA() {
  return (
    <section id="cta" className="scroll-mt-[72px] pb-28 pt-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal>
          <div className="relative mx-auto max-w-[940px] overflow-hidden rounded-[28px] border border-[color-mix(in_srgb,var(--color-accent)_22%,rgba(255,255,255,.1))] bg-[rgba(255,255,255,.015)] px-8 py-[72px] text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[120px] left-1/2 h-[360px] w-[640px] -translate-x-1/2 blur-[10px] [background:radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_22%,transparent),transparent)] motion-safe:animate-glow"
            />
            <div className="relative">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
                Get started
              </div>
              <h2 className="mx-auto mt-4 max-w-[640px] text-[clamp(30px,4.4vw,50px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink [text-wrap:balance]">
                Build a complete AI inventory in minutes
              </h2>
              <p className="mx-auto mt-[18px] max-w-[560px] text-lg leading-relaxed text-body">
                Schedule a demo to see how FireTail can instantly provide a complete picture of
                your AI usage across code, cloud and users.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="#" size="lg">
                  Schedule your demo
                  <ArrowRight size={16} strokeWidth={2.2} />
                </ButtonLink>
                <ButtonLink href="#" variant="ghost" size="lg">
                  Start free trial
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
