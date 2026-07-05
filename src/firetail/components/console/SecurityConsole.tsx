import { ArrowUp } from 'lucide-react';
import { useLiveDashboard } from '../../hooks/useLiveDashboard';
import firetailMark from '../../assets/firetail-mark.png';
import { ActivityFeed } from './ActivityFeed';
import { StatTile } from './StatTile';
import { TrafficBars } from './TrafficBars';

interface SecurityConsoleProps {
  /** When false the dashboard renders a static snapshot (tickers stopped). */
  live?: boolean;
}

/**
 * The hero's mock "AI Security Console": header chip with a pulsing LIVE
 * badge, two stat tiles, a left-scrolling traffic chart and a live activity
 * feed — all driven by useLiveDashboard.
 */
export function SecurityConsole({ live = true }: SecurityConsoleProps) {
  const { threats, calls, bars, feed } = useLiveDashboard(live);

  return (
    <div className="card-fill shadow-console overflow-hidden rounded-[18px] border border-white/10">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-white/8 bg-white/2 px-4 py-[13px]">
        <div className="flex items-center gap-[9px]">
          <img src={firetailMark} alt="" className="block size-4 object-contain" />
          <span className="text-[13.5px] font-semibold tracking-[-0.01em]">
            AI Security Console
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-success">
          <span
            className="size-[7px] rounded-full bg-success shadow-[0_0_0_3px_rgba(34,197,94,.18)] motion-safe:animate-pulse-dot"
            style={{ animationDuration: '1.6s' }}
          />
          LIVE
        </div>
      </div>

      {/* Stat tiles */}
      <div className="flex gap-3 px-4 pb-1.5 pt-4">
        <StatTile
          label="Threats blocked · 24h"
          value={threats.toLocaleString()}
          footer={
            <span className="flex items-center gap-1 text-[11.5px] text-success">
              <ArrowUp size={12} strokeWidth={2.4} />
              +12% vs. yesterday
            </span>
          }
        />
        <StatTile
          label="AI calls / min"
          value={calls.toLocaleString()}
          footer={<span className="text-[11.5px] text-muted">across 9 providers</span>}
        />
      </div>

      <TrafficBars bars={bars} />
      <ActivityFeed feed={feed} />
    </div>
  );
}
