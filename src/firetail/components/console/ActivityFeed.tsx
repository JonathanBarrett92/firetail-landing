import type { LiveEvent } from '../../hooks/useLiveDashboard';

interface ActivityFeedProps {
  /** Visible events, newest first. */
  feed: LiveEvent[];
}

/**
 * The console's "Live activity" list. Rows are keyed by event id so existing
 * rows keep their DOM nodes when a new event is prepended — only the new row
 * mounts and plays its slide-in animation.
 */
export function ActivityFeed({ feed }: ActivityFeedProps) {
  return (
    <div className="px-4 pb-4 pt-3">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-body">
        Live activity
      </span>
      <div className="mt-2.5 flex min-h-[196px] flex-col gap-[7px]">
        {feed.map((event) => (
          <div
            key={event.id}
            className="flex items-center gap-2.5 rounded-[9px] border border-white/6 bg-[rgba(255,255,255,.025)] px-[11px] py-[9px] motion-safe:animate-feed-in"
          >
            <span
              className="size-2 flex-none rounded-full"
              style={{ background: event.color }}
            />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#E4E4E7]">
              {event.text}
            </span>
            <span className="flex-none rounded-md border border-white/7 bg-white/4 px-[7px] py-0.5 font-mono text-[10.5px] text-muted">
              {event.provider}
            </span>
            <span className="w-8 flex-none text-right font-mono text-[10.5px] text-faint">
              {event.age}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
