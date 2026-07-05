import { useCallback, type PointerEvent } from 'react';

/**
 * Returns a pointermove handler that mirrors the cursor position into the
 * `--mx`/`--my` CSS custom properties of the hovered element. Combined with a
 * radial-gradient mask, this drives the dot-matrix spotlight on the
 * "How it works" cards.
 */
export function useSpotlight<T extends HTMLElement>() {
  return useCallback((event: PointerEvent<T>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);
}
