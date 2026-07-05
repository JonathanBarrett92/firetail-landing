import type { ReactNode } from 'react';

interface StatTileProps {
  /** Mono uppercase label, e.g. "Threats blocked · 24h". */
  label: string;
  /** Pre-formatted display value. */
  value: string;
  /** Small trend / context line under the value. */
  footer?: ReactNode;
}

/** One numeric tile inside the AI Security Console. */
export function StatTile({ label, value, footer }: StatTileProps) {
  return (
    <div className="flex-1 rounded-xl border border-white/8 bg-white/2 px-3.5 py-[13px]">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">{label}</div>
      <div className="mt-1.5 font-mono text-[27px] font-semibold tracking-[-0.02em] text-ink">
        {value}
      </div>
      {footer && <div className="mt-1">{footer}</div>}
    </div>
  );
}
