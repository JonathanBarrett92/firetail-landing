/**
 * All static copy and data for the FireTail landing page, extracted verbatim
 * from the design prototype (`FireTail Landing.dc.html`). Keeping it in one
 * module makes the copy easy to review and the components purely structural.
 */
import { Activity, EyeOff, Layers, Scale, ShieldCheck, type LucideIcon } from 'lucide-react';

import customerAnthony from './assets/customer-anthony.png';
import customerDaniel from './assets/customer-daniel.png';
import customerMikko from './assets/customer-mikko.png';
import customerPhilip from './assets/customer-philip.png';
import customerTed from './assets/customer-ted.png';
import resourceBanking from './assets/resource-banking.png';
import resourceLaw from './assets/resource-law.png';
import resourceRelease from './assets/resource-release.png';

export interface NavLink {
  label: string;
  href: string;
}

export interface SolutionItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export interface Award {
  name: string;
  url: string;
}

export interface Testimonial {
  heading: string;
  quote: string;
  name: string;
  role: string;
  /** Optional accent mono credential line under the role. */
  credential?: string;
  avatar: string;
}

export interface Resource {
  date: string;
  title: string;
  description: string;
  image: string;
  url: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export type Severity = 'high' | 'med' | 'low';

export interface LiveEventTemplate {
  text: string;
  provider: string;
  severity: Severity;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Blog', href: '#' },
  { label: 'Podcast', href: '#' },
  { label: 'Resources', href: '#' },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    icon: EyeOff,
    title: 'Eliminate Shadow AI',
    description: 'Discover and shut down unsanctioned AI across your workforce.',
    href: '#',
  },
  {
    icon: Layers,
    title: 'Centralized AI Logging',
    description: 'Unify every AI and API log in one searchable place.',
    href: '#',
  },
  {
    icon: ShieldCheck,
    title: 'AI Security Posture Management',
    description: 'See and prioritize your entire AI attack surface.',
    href: '#',
  },
  {
    icon: Activity,
    title: 'AI Detection & Response',
    description: 'Detect threats and automatically respond in real time.',
    href: '#',
  },
  {
    icon: Scale,
    title: 'EU AI Act Readiness',
    description: 'Map controls and prove compliance on demand.',
    href: '#',
  },
];

export const AWARDS: Award[] = [
  {
    name: 'AICPA SOC 2 Type II',
    url: 'https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services',
  },
  { name: 'Cybertech 100', url: 'https://fintech.global/cybertech100/' },
  { name: 'BlackHat Asia · Finalist', url: 'https://blackhat.com/html/blog/2025-03-25.html' },
  { name: 'BlackHat USA · Finalist', url: 'https://blackhat.com/us-25/spotlight.html' },
  {
    name: 'CSA Trustworthy AI',
    url: 'https://cloudsecurityalliance.org/artifacts/ai-trustworthy-pledge-overview',
  },
  { name: 'TechCrunch Battlefield 200', url: 'https://techcrunch.com/startup-battlefield/' },
  {
    name: 'Gartner · Recognized',
    url: 'https://www.gartner.com/reviews/product/firetail-884319111?marketSeoName=ai-security-and-anomaly-detection',
  },
  {
    name: 'NVTC Cyber50 Awards',
    url: 'https://www.nvtc.org/press-releases/northern-virginia-technology-council-announces-2024-nvtc-cyber50-honorees/',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    heading: 'AI is the next frontier',
    quote:
      'We’ve been fighting malware and hackers for decades. But now, AI is the next frontier, and the old playbook won’t work. FireTail gets this. They’re not just building another wall; they’re creating the tools that companies need to innovate without flying blind. It’s the right approach for the new risks that AI brings.',
    name: 'Mikko Hyppönen',
    role: 'Technology researcher, speaker and best-selling author.',
    avatar: customerMikko,
  },
  {
    heading: 'Single-pane-of-glass view we need',
    quote:
      'AI security is complex. Older tools just threw lists of problems at us without any clear way to prioritize them. FireTail helps us go a step further by showing us where the actual risks are. We’ve integrated FireTail into our cloud platforms, and it’s given us the single-pane-of-glass view we needed.',
    name: 'Daniel Grzelak',
    role: 'CTO at Plerion',
    avatar: customerDaniel,
  },
  {
    heading: 'Innovation + ease of deployment = win',
    quote:
      'I see a lot of technologies but when there is a real understanding of the importance of an effective and easy deployment combined with real innovation to meet a need... I get excited. It’s why I’m a huge fan of FireTail and what they are doing.',
    name: 'Anthony Johnson',
    role: 'Managing Partner, Delve Risk',
    credential: 'Former F100 CISO',
    avatar: customerAnthony,
  },
  {
    heading: 'The FireTail team is the real deal',
    quote:
      'AI security is an immense, rapidly-evolving problem, and you need the right people on it. The FireTail team is the real deal. They have the deep experience and vision needed to effectively solve this challenge, and they’re great people to work with.',
    name: 'Ted Julian',
    role: 'Cybersecurity Founder & Investor',
    credential: '20+ Years in Cybersecurity',
    avatar: customerTed,
  },
  {
    heading: 'Built for teams who take a modern approach',
    quote:
      'We like how FireTail is built for teams who take a modern approach to security, measuring and identifying issues right where they potentially are, as well as giving confidence that our APIs are secured as we expect them to be. Their software is fully transparent and integrates with our existing services. Their team was very helpful and responsive in getting it deployed.',
    name: 'Philip Rees',
    role: 'CTO, Tidal Cloud',
    credential: '65M+ calls/month',
    avatar: customerPhilip,
  },
];

export const RESOURCES: Resource[] = [
  {
    date: 'June 29, 2026',
    title: 'You Own the AI Risk in Your Bank. Can You See It?',
    description:
      'If you run security at a bank, the AI problem has already landed on your desk, whether or not anyone formally put it there. The question that decides how the next year goes is a simple one: can you actually see what AI your people are using, control what data goes into it, and produce a record of it on demand? For most institutions, honestly, the answer is no.',
    image: resourceBanking,
    url: '#',
  },
  {
    date: 'June 24, 2026',
    title: 'See it. Govern it. Prove it. The latest FireTail release...',
    description:
      'AI is no longer arriving at organizations through a front door anyone is watching. It shows up in code repositories as agents wired into production systems. It shows up in Microsoft 365, in the browser, in the consumer tools people reach for to get through their day. And it shows up faster than most security and governance teams can see, let alone control.',
    image: resourceRelease,
    url: '#',
  },
  {
    date: 'June 9, 2026',
    title: 'AI Governance for Law Firms: From Policy to Proof',
    description:
      'A junior associate pastes a deposition transcript into ChatGPT to summarise it before a 9am call. A partner uses a consumer LLM to brainstorm settlement positions on a live matter. A paralegal drops a draft complaint into a free AI tool to tighten the prose. An AI agent quietly queries the document management system overnight to pull together a closing checklist.',
    image: resourceLaw,
    url: '#',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'AI Security Overview', href: '#' },
      { label: 'AI Discovery', href: '#' },
      { label: 'AI Inventory', href: '#' },
      { label: 'Eliminate Shadow AI', href: '#' },
      { label: 'AI Security Posture Management', href: '#' },
      { label: 'Shift-Left AI Security', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Home', href: '#' },
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'Release Notes', href: '#' },
      { label: 'AI Incident Tracker', href: '#' },
    ],
  },
];

export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/channel/UCb9YqdM1RxtqpM91za4OsIg',
  linkedin: 'https://www.linkedin.com/company/77663520/',
} as const;

export const WEBINAR_URL = 'https://youtu.be/YQUAlpbqlCs';
export const EU_AI_ACT_URL = 'https://getaiactready.eu/';

/* ------------------------------------------------------------------ */
/* Live "AI Security Console" data                                     */
/* ------------------------------------------------------------------ */

export const LIVE_EVENTS: LiveEventTemplate[] = [
  { text: 'Prompt injection blocked', provider: 'OpenAI', severity: 'high' },
  { text: 'Shadow AI app detected', provider: 'Chrome ext', severity: 'med' },
  { text: 'PII redacted in response', provider: 'Anthropic', severity: 'low' },
  { text: 'Data exfil attempt stopped', provider: 'Gemini', severity: 'high' },
  { text: 'Guardrail policy enforced', provider: 'Copilot', severity: 'low' },
  { text: 'New model discovered', provider: 'Bedrock', severity: 'med' },
  { text: 'Jailbreak attempt flagged', provider: 'Llama 3', severity: 'high' },
  { text: 'Token usage within budget', provider: 'Mistral', severity: 'low' },
  { text: 'Sensitive prompt quarantined', provider: 'Azure AI', severity: 'med' },
  { text: 'Policy check passed', provider: 'Cohere', severity: 'low' },
];

export const SEVERITY_COLOR: Record<Severity, string> = {
  high: '#F0563A',
  med: '#FF8A3D',
  low: '#22C55E',
};

/** Display ages for the five visible feed rows, newest first. */
export const FEED_AGES = ['now', '2s', '5s', '9s', '14s'];
