import { useEffect, useRef, useState } from 'react';
import {
  FEED_AGES,
  LIVE_EVENTS,
  SEVERITY_COLOR,
  type LiveEventTemplate,
} from '../content';

export interface LiveEvent extends LiveEventTemplate {
  id: number;
  color: string;
  age: string;
}

/** Feed row + "Threats blocked" tick (the counter increments exactly +1 per row). */
const FEED_TICK_MS = 2100;
/** Traffic chart scrolls at 850ms, slightly faster than 2x the threats blocked. */
const BARS_TICK_MS = 850;
const BAR_COUNT = 28;
const VISIBLE_ROWS = 5;
const THREATS_START = 683;
const CALLS_START = 4231;
const CALLS_MIN = 3200;
const CALLS_MAX = 5400;

/**
 * Bar height (%) is a function of event severity plus a small offset that is
 * stable per event type — deliberately not random noise.
 */
function barHeight(event: LiveEventTemplate): number {
  const base = { high: 82, med: 52, low: 26 }[event.severity];
  return Math.min(96, base + (event.text.length % 7) * 3);
}

function randomTemplate(): LiveEventTemplate {
  return LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)];
}

/**
 * Drives the hero "AI Security Console": a live activity feed, threat/call
 * counters and a left-scrolling traffic bar chart, on two independent tickers.
 * Both tickers stop when `live` is false and are cleaned up on unmount.
 */
export function useLiveDashboard(live: boolean) {
  const nextId = useRef(100);
  const makeEvent = (position: number): LiveEvent => {
    const template = randomTemplate();
    return {
      ...template,
      id: nextId.current++,
      color: SEVERITY_COLOR[template.severity],
      age: FEED_AGES[position] ?? `${position * 4}s`,
    };
  };

  const [threats, setThreats] = useState(THREATS_START);
  const [calls, setCalls] = useState(CALLS_START);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BAR_COUNT }, (_, i) => barHeight(LIVE_EVENTS[i % LIVE_EVENTS.length])),
  );
  const [feed, setFeed] = useState<LiveEvent[]>(() =>
    Array.from({ length: VISIBLE_ROWS }, (_, i) => makeEvent(i)),
  );

  useEffect(() => {
    if (!live) return;

    const feedTimer = window.setInterval(() => {
      setFeed((prev) =>
        [makeEvent(0), ...prev.slice(0, VISIBLE_ROWS - 1)].map((event, i) => ({
          ...event,
          age: FEED_AGES[i] ?? `${i * 4}s`,
        })),
      );
      setThreats((prev) => prev + 1);
      setCalls((prev) =>
        Math.max(CALLS_MIN, Math.min(CALLS_MAX, prev + Math.round((Math.random() - 0.42) * 260))),
      );
    }, FEED_TICK_MS);

    const barsTimer = window.setInterval(() => {
      setBars((prev) => [...prev.slice(1), barHeight(randomTemplate())]);
    }, BARS_TICK_MS);

    return () => {
      window.clearInterval(feedTimer);
      window.clearInterval(barsTimer);
    };
    // makeEvent is stable in behaviour; recreating the intervals on `live` only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  return { threats, calls, bars, feed };
}
