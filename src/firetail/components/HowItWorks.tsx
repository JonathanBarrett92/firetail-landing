import { useSpotlight } from '../hooks/useSpotlight';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const STEPS = [
  {
    title: 'Get started',
    body: 'Schedule an onboarding call with a FireTail specialist to start your 14-day free trial.',
  },
  {
    title: 'Build your AI inventory',
    body: 'In minutes, get a complete picture of AI usage throughout your organization across code, cloud and user. Then, assess and understand your AI risk.',
  },
  {
    title: 'Develop informed AI governance',
    body: 'Turn policy into enforced technical controls, with audit-ready evidence for every AI interaction.',
  },
];

/** "How does FireTail work?" — three numbered steps with a dot-matrix spotlight. */
export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-[72px] border-y border-white/6 bg-canvas-alt py-26">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="How does FireTail work?"
          title="FireTails unique, end-to-end approach to AI security."
        />
        <div className="mt-11 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 100}>
              <SpotlightCard index={i + 1} title={step.title} body={step.body} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SpotlightCardProps {
  index: number;
  title: string;
  body: string;
}

/**
 * Step card hiding an accent dot-matrix layer that is revealed as a
 * cursor-following radial spotlight on hover. The card deliberately does not
 * translate on hover — only the border and the dot layer respond.
 */
function SpotlightCard({ index, title, body }: SpotlightCardProps) {
  const onPointerMove = useSpotlight<HTMLDivElement>();

  return (
    <div
      onPointerMove={onPointerMove}
      className="relative isolate h-full overflow-hidden rounded-2xl border border-white/9 bg-white/2 p-7 transition-[border-color] duration-200 [--dot-op:0] hover:border-accent/40 hover:[--dot-op:1]"
    >
      {/* Dot-matrix layer: sits above the card fill, below the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-[350ms]"
        style={{
          opacity: 'var(--dot-op, 0)',
          backgroundImage:
            'radial-gradient(color-mix(in srgb, var(--color-accent) 62%, transparent) 1px, transparent 1.7px)',
          backgroundSize: '15px 15px',
          maskImage:
            'radial-gradient(circle 170px at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,.35) 45%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(circle 170px at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,.35) 45%, transparent 72%)',
        }}
      />
      <div className="font-mono text-[40px] font-semibold leading-none tracking-[-0.03em] text-accent-soft">
        {index}.
      </div>
      <h3 className="mt-[18px] text-[19px] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-[9px] text-[15px] leading-relaxed text-body">{body}</p>
    </div>
  );
}
