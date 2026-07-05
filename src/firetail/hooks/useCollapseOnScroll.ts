import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether the page is scrolled to the very top via an
 * IntersectionObserver on a 1px sentinel rendered at the top of the document
 * (attach `sentinelRef` there). Starts closed so the webinar banner animates
 * open on load, exactly like the prototype.
 */
export function useCollapseOnScroll() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) {
      setAtTop(true);
      return;
    }
    // The 8px top margin mirrors the prototype's `top >= -8` tolerance.
    const observer = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting), {
      rootMargin: '8px 0px 0px 0px',
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return { sentinelRef, atTop };
}
