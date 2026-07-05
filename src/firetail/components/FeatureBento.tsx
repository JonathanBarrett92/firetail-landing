import { Check, FlaskConical, Gauge, Layers, ShieldCheck, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconTile } from './ui/IconTile';
import { MockToggle } from './ui/MockToggle';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/** The four platform pillars, each with a small bespoke visual. */
const FEATURES: { icon: LucideIcon; title: string; body: string; visual: ReactNode }[] = [
  {
    icon: ShieldCheck,
    title: 'Effortless AI governance',
    body: 'Enforce policy with a flexible engine. Start with pre-built OWASP, MITRE ATLAS & NIST frameworks, or build custom rules in minutes.',
    visual: <GovernanceVisual />,
  },
  {
    icon: Gauge,
    title: 'AI security posture',
    body: 'A real-time view of your entire AI attack surface. Correlate deep discovery with continuous testing to prioritize what matters most.',
    visual: <PostureVisual />,
  },
  {
    icon: Layers,
    title: 'Centralized AI logging',
    body: 'Unify logs across every provider. Universal threat detection for PII and prompt injection, with automated response built in.',
    visual: <LoggingVisual />,
  },
  {
    icon: FlaskConical,
    title: 'AI security testing',
    body: 'Embed automated red-teaming into your AI lifecycle to catch prompt injection and jailbreaks before they ever ship.',
    visual: <TestingVisual />,
  },
];

/** "One platform, end-to-end AI security" — the 4-pillar feature bento. */
export function FeatureBento() {
  return (
    <section id="features" className="scroll-mt-[72px] py-26">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          eyebrow="The platform"
          title="One platform, end-to-end AI security"
          subtitle="From discovery to governance, FireTail gives every team the visibility and control to move fast — safely."
        />
        <div className="mt-11 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))]">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 80}>
              <div className="card-fill h-full rounded-2xl border border-white/9 p-[26px] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/42 hover:shadow-card-lift">
                <IconTile icon={feature.icon} />
                <h3 className="mt-[18px] text-xl font-semibold tracking-[-0.02em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-body">{feature.body}</p>
                <div className="mt-5">{feature.visual}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Two policy toggle rows. */
function GovernanceVisual() {
  return (
    <div className="flex flex-col gap-2">
      {['OWASP LLM Top 10', 'Block sensitive data egress'].map((policy) => (
        <div
          key={policy}
          className="flex items-center justify-between rounded-[9px] border border-white/6 bg-white/3 px-[11px] py-2"
        >
          <span className="text-[13px] text-[#D4D4D8]">{policy}</span>
          <MockToggle />
        </div>
      ))}
    </div>
  );
}

/** Risk score gauge (conic 82%) with critical/high severity bars. */
function PostureVisual() {
  return (
    <div className="flex items-center gap-4">
      <div className="grid size-[70px] flex-none place-items-center rounded-full [background:conic-gradient(var(--color-accent)_82%,rgba(255,255,255,.08)_0)]">
        <div className="grid size-[54px] place-items-center rounded-full bg-inset font-mono text-[17px] font-semibold text-ink">
          82
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-[7px]">
        <SeverityBar label="Critical" count={3} width="22%" colorClass="bg-critical" />
        <SeverityBar label="High" count={11} width="48%" colorClass="bg-accent" />
      </div>
    </div>
  );
}

function SeverityBar({
  label,
  count,
  width,
  colorClass,
}: {
  label: string;
  count: number;
  width: string;
  colorClass: string;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-[11.5px] text-body">
        <span>{label}</span>
        <span>{count}</span>
      </div>
      <div className="h-[5px] rounded-[3px] bg-white/8">
        <div className={`h-full rounded-[3px] ${colorClass}`} style={{ width }} />
      </div>
    </div>
  );
}

/** Mono log excerpt with colored detect/allow/block verbs. */
function LoggingVisual() {
  return (
    <div className="rounded-[9px] border border-white/7 bg-inset px-[13px] py-3 font-mono text-[11.5px] leading-[1.9] text-muted">
      <div>
        <span className="text-faint">12:04:22</span> <span className="text-accent">detect</span>{' '}
        PII in output → redacted
      </div>
      <div>
        <span className="text-faint">12:04:25</span> <span className="text-success">allow</span>{' '}
        prompt · policy ok
      </div>
      <div>
        <span className="text-faint">12:04:29</span> <span className="text-critical">block</span>{' '}
        injection attempt
      </div>
    </div>
  );
}

/** Red-team test result chips. */
function TestingVisual() {
  return (
    <div className="flex flex-wrap gap-2">
      {['Prompt injection', 'Jailbreak'].map((test) => (
        <span
          key={test}
          className="inline-flex items-center gap-1.5 rounded-lg border border-success/22 bg-success/10 px-[11px] py-1.5 text-[12.5px] text-success-soft"
        >
          <Check size={13} strokeWidth={2.6} />
          {test}
        </span>
      ))}
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/26 bg-accent/12 px-[11px] py-1.5 text-[12.5px] text-accent">
        <TriangleAlert size={13} strokeWidth={2.4} />
        Data leak · 1
      </span>
    </div>
  );
}
