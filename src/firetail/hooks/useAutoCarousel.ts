import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Cyclic slide index with auto-advance. `pause`/`resume` (typically bound to
 * mouse enter/leave) suspend the auto-advance without resetting its timer.
 */
export function useAutoCarousel(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [count, intervalMs]);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const pause = useCallback(() => {
    paused.current = true;
  }, []);
  const resume = useCallback(() => {
    paused.current = false;
  }, []);

  return { index, goTo: setIndex, next, prev, pause, resume };
}
