import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  /** Mono uppercase kicker above the title; omit to render the title alone. */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
}

/** Standard section header: eyebrow + H2 + optional subtitle, revealed on scroll. */
export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-[680px]', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          'text-[clamp(30px,4vw,46px)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink [text-wrap:balance]',
          eyebrow && 'mt-4',
        )}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-body">{subtitle}</p>}
    </Reveal>
  );
}
