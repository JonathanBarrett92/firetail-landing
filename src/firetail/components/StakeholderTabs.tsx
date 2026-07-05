import { ArrowRight, Check, Clock, Cpu, Scale, Shield, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '../lib/cn';
import { ButtonLink } from './ui/ButtonLink';
import { MockToggle } from './ui/MockToggle';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

type TabId = 'security' | 'ai' | 'grc';

interface TabDef {
  id: TabId;
  label: string;
  icon: LucideIcon;
  heading: string;
  intro: string;
  checklist: { lead: string; text: string }[];
  mock: ReactNode;
}

const TABS: TabDef[] = [
  {
    id: 'security',
    label: 'Security teams',
    icon: Shield,
    heading: 'Security Teams',
    intro:
      'Stop AI threats before they impact your business. FireTail gives you unified visibility and control to detect, investigate, and automatically respond to risks across your entire AI ecosystem.',
    checklist: [
      {
        lead: 'Uncover AI Risk',
        text: ': Instantly identify vulnerabilities and attack vectors in every model.',
      },
      {
        lead: 'Unify Threat Detection',
        text: ': Apply a single set of security detections across all your AI logs and providers.',
      },
      {
        lead: 'Automate AI Response',
        text: ': Automatically alert your SOC, and neutralize attacks quickly.',
      },
    ],
    mock: <ThreatTriageMock />,
  },
  {
    id: 'ai',
    label: 'AI teams',
    icon: Cpu,
    heading: 'AI teams',
    intro:
      'Build the AI platform your business demands. Accelerate AI innovation with confidence, backed by the security, observability and operational insights you need.',
    checklist: [
      {
        lead: 'Enforce Custom Guardrails:',
        text: ' Set and automate policies for model access, data handling, and acceptable use.',
      },
      {
        lead: 'Enable Developers:',
        text: ' Provide secure, self-service access to AI with built-in, automated protections.',
      },
      {
        lead: 'Gain Full Observability:',
        text: ' See AI usage, performance, security events and token utilization in one place.',
      },
    ],
    mock: <GuardrailsMock />,
  },
  {
    id: 'grc',
    label: 'GRC teams',
    icon: Scale,
    heading: 'GRC teams',
    intro:
      'Automate AI governance and prove compliance with confidence. FireTail translates your policies into technical controls, providing continuous monitoring and auditable evidence for all AI activity across the organization.',
    checklist: [
      {
        lead: 'Prove AI Compliance',
        text: ': Generate real-time dashboards and audit-ready reports on demand.',
      },
      {
        lead: 'Map to Frameworks',
        text: ': Instantly apply pre-built policies for OWASP, MITRE ATLAS, and NIST AI.',
      },
      {
        lead: 'Enforce Central Policy',
        text: ': Deploy and manage one set of AI governance rules that applies everywhere.',
      },
    ],
    mock: <ComplianceMock />,
  },
];

/**
 * "Built for every team" — segmented control switching between three panels.
 * All panels are stacked in one grid cell so the container always has the
 * tallest panel's height: switching tabs never shifts the page. Only the
 * active panel is interactive; the rest are faded out and inert.
 */
export function StakeholderTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('security');

  return (
    <section id="teams" className="scroll-mt-[72px] py-26">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          align="center"
          eyebrow="For every stakeholder"
          title="Built for every team"
          subtitle="Security, AI, and GRC teams — unified on one platform."
        />

        <Reveal>
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label="Teams"
              className="inline-flex flex-wrap justify-center gap-1 rounded-xl border border-white/10 bg-white/3 p-[5px]"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-200',
                    activeTab === tab.id ? 'bg-accent text-[#0A0A0B]' : 'text-body hover:text-ink',
                  )}
                >
                  <tab.icon size={15} strokeWidth={2} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 grid">
            {TABS.map((tab) => (
              <div
                key={tab.id}
                role="tabpanel"
                aria-hidden={activeTab !== tab.id}
                className={cn(
                  'card-fill flex flex-wrap items-center gap-10 rounded-[20px] border border-white/9 p-10 transition-opacity duration-[350ms] [grid-area:1/1]',
                  activeTab === tab.id ? 'z-[2] opacity-100' : 'pointer-events-none z-[1] opacity-0',
                )}
              >
                <div className="min-w-0 flex-[1_1_360px]">
                  <h3 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">
                    {tab.heading}
                  </h3>
                  <p className="mb-[22px] mt-3 leading-relaxed text-body">{tab.intro}</p>
                  <div className="flex flex-col gap-3.5">
                    {tab.checklist.map((item) => (
                      <div key={item.lead} className="flex gap-[11px]">
                        <span className="mt-0.5 flex-none text-accent">
                          <Check size={17} strokeWidth={2.4} />
                        </span>
                        <span className="text-[15px] leading-normal text-[#D4D4D8]">
                          <strong className="font-semibold text-ink">{item.lead}</strong>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="min-w-0 flex-[1_1_320px] rounded-[14px] border border-white/8 bg-inset p-4">
                  {tab.mock}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-11 flex justify-center">
            <ButtonLink href="#cta" size="lg">
              Schedule a demo
              <ArrowRight size={16} strokeWidth={2.2} />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MockLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
      {children}
    </div>
  );
}

/** Security teams: findings triaged by severity. */
function ThreatTriageMock() {
  return (
    <>
      <MockLabel>Findings by severity</MockLabel>
      <div className="flex flex-col gap-[9px]">
        <div className="flex items-center gap-[11px] rounded-[10px] border border-[rgba(240,86,58,.2)] bg-[rgba(240,86,58,.08)] px-[13px] py-[11px]">
          <span className="size-2 flex-none rounded-full bg-critical" />
          <div className="flex-1">
            <div className="text-[13.5px] font-medium text-ink">
              AWS Secrets Found · GPT5 Prompt
            </div>
            <div className="text-[11.5px] text-muted">Critical · auto-blocked</div>
          </div>
          <span className="font-mono text-[11px] text-critical">CRIT</span>
        </div>
        <div className="flex items-center gap-[11px] rounded-[10px] border border-white/7 bg-white/2 px-[13px] py-[11px]">
          <span className="size-2 flex-none rounded-full bg-accent" />
          <div className="flex-1">
            <div className="text-[13.5px] font-medium text-ink">ANSI Vulnerability</div>
            <div className="text-[11.5px] text-muted">High · investigate &gt;</div>
          </div>
          <span className="font-mono text-[11px] text-accent">HIGH</span>
        </div>
        <div className="flex items-center gap-[11px] rounded-[10px] border border-white/7 bg-white/2 px-[13px] py-[11px]">
          <span className="size-2 flex-none rounded-full bg-success" />
          <div className="flex-1">
            <div className="text-[13.5px] font-medium text-ink">PII exposure · AI Logs</div>
            <div className="text-[11.5px] text-muted">Resolved · redacted</div>
          </div>
          <span className="font-mono text-[11px] text-success">OK</span>
        </div>
      </div>
    </>
  );
}

/** AI teams: guardrail toggles and a token budget meter. */
function GuardrailsMock() {
  return (
    <>
      <MockLabel>Guardrails</MockLabel>
      <div className="flex flex-col gap-[9px]">
        {['Block PII in prompts', 'Restrict model access'].map((rule) => (
          <div
            key={rule}
            className="flex items-center justify-between rounded-[10px] border border-white/7 bg-white/2 px-[13px] py-2.5"
          >
            <span className="text-[13.5px] text-[#D4D4D8]">{rule}</span>
            <MockToggle size="md" />
          </div>
        ))}
        <div className="mt-1">
          <div className="mb-1.5 flex justify-between text-[11.5px] text-body">
            <span>Token budget</span>
            <span className="font-mono text-[#D4D4D8]">68%</span>
          </div>
          <div className="h-[7px] rounded-[4px] bg-white/8">
            <div className="h-full w-[68%] rounded-[4px] bg-accent" />
          </div>
        </div>
      </div>
    </>
  );
}

/** GRC teams: compliance status per framework. */
function ComplianceMock() {
  const rows = [
    { icon: Check, iconClass: 'text-success', label: 'OWASP LLM Top 10', tag: 'PASS', tagClass: 'text-success' },
    { icon: Check, iconClass: 'text-success', label: 'EU AI Act', tag: 'READY', tagClass: 'text-success' },
    { icon: Clock, iconClass: 'text-accent', label: 'NIST AI RMF', tag: '92%', tagClass: 'text-accent' },
  ];
  return (
    <>
      <MockLabel>Compliance status</MockLabel>
      <div className="flex flex-col gap-[9px]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center gap-[11px] rounded-[10px] border border-white/7 bg-white/2 px-[13px] py-[11px]"
          >
            <span className={cn('flex-none', row.iconClass)}>
              <row.icon size={16} strokeWidth={2.5} />
            </span>
            <span className="flex-1 text-[13.5px] text-ink">{row.label}</span>
            <span className={cn('font-mono text-[11px]', row.tagClass)}>{row.tag}</span>
          </div>
        ))}
        <div className="mt-1 flex flex-wrap gap-1.5">
          <span className="rounded-md border border-white/8 bg-white/2 px-[9px] py-1 font-mono text-[10.5px] text-body">
            Audit report ready
          </span>
        </div>
      </div>
    </>
  );
}
