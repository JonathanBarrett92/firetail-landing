import { Play } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface WebinarBannerProps {
  /** Whether the banner is expanded; driven by useCollapseOnScroll. */
  open: boolean;
  watchUrl: string;
  children?: ReactNode;
}

/**
 * Accent announcement bar that sits under the sticky header. It slides open
 * (animated max-height) when the page is at the very top and collapses once
 * the user scrolls down.
 */
export function WebinarBanner({ open, watchUrl, children }: WebinarBannerProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  // Track the rendered height so max-height animates to the exact value.
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => setContentHeight(el.scrollHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="region"
      aria-label="Webinar announcement"
      className="overflow-hidden"
      style={{
        maxHeight: open ? contentHeight : 0,
        opacity: open ? 1 : 0,
        transition: 'max-height .42s cubic-bezier(.2,.7,.2,1), opacity .32s ease',
      }}
      aria-hidden={!open}
    >
      <div
        ref={contentRef}
        className="border-b border-[color-mix(in_srgb,var(--color-accent)_62%,#000)] bg-accent text-[#0A0A0B]"
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-3.5 px-6 py-[9px]">
          <span className="text-center text-[13.5px] leading-[1.35] tracking-[-0.01em]">
            {children ?? (
              <>
                <strong className="font-bold">The EU AI Act</strong> — A CISO’s Perspective · Free
                webinar with Florence Mottay, CISO at Zalando
              </>
            )}
          </span>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-[7px] rounded-lg bg-[#08201F] px-[15px] py-1.5 text-[12.5px] font-semibold text-ink transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-canvas-alt"
          >
            <Play size={12} fill="currentColor" strokeWidth={0} />
            Watch Now
          </a>
        </div>
      </div>
    </div>
  );
}
