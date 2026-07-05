interface TrafficBarsProps {
  /** Bar heights as percentages, oldest first. */
  bars: number[];
}

/**
 * The "AI traffic" chart: a discrete left-scrolling time graph. Bars are keyed
 * by position and have no height transition on purpose — each tick every bar
 * snaps to its right neighbour's previous height (see useLiveDashboard).
 */
export function TrafficBars({ bars }: TrafficBarsProps) {
  return (
    <div className="px-4 pb-1.5 pt-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-body">
          AI traffic
        </span>
        <span className="font-mono text-[10.5px] text-faint">last 60 min</span>
      </div>
      <div className="mt-2.5 flex h-[62px] items-end gap-[3px]">
        {bars.map((height, i) => (
          <div
            key={i}
            className="min-h-[3px] flex-1 self-end rounded-[3px] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-accent)_80%,#fff),var(--color-accent))]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}
