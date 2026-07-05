import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { SolutionItem } from '../content';
import { cn } from '../lib/cn';
import { IconTile } from './ui/IconTile';

/** Grace period before a mouse-leave actually closes the panel. */
const CLOSE_DELAY_MS = 130;

interface SolutionsMenuProps {
  items: SolutionItem[];
}

/**
 * "Solutions" dropdown mega-menu. Opens on hover and on click; closes on item
 * click, mouse-leave (after a short grace period), Escape, and outside click.
 */
export function SolutionsMenu({ items }: SolutionsMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>(undefined);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };
  const toggle = () => {
    window.clearTimeout(closeTimer.current);
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={wrapRef}
      className="relative flex items-center"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="true"
        aria-expanded={open}
        className="inline-flex cursor-pointer items-center gap-[5px] text-sm font-medium text-body transition-colors hover:text-ink"
      >
        Solutions
        <ChevronDown
          size={14}
          strokeWidth={2}
          className={cn(
            'transition-transform duration-[220ms] ease-[cubic-bezier(.2,.7,.2,1)]',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        /* pt-3.5 bridges the hover gap between the trigger and the panel. */
        <div className="absolute left-0 top-full z-[60] pt-3.5">
          <div className="w-[352px] rounded-[14px] border border-white/10 bg-[linear-gradient(180deg,#0B2E2F,#0A2526)] p-2 shadow-[0_26px_60px_-22px_rgba(0,0,0,.8),0_0_0_1px_rgba(255,255,255,.02)_inset] motion-safe:animate-menu-in">
            <div className="flex flex-col gap-0.5">
              {items.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={(event) => {
                    // Placeholder links ("#") shouldn't scroll the page to the top.
                    if (item.href === '#') event.preventDefault();
                    setOpen(false);
                  }}
                  className="flex items-start gap-3 rounded-[10px] px-3 py-[11px] transition-colors hover:bg-white/5"
                >
                  <IconTile icon={item.icon} size="sm" />
                  <span className="block min-w-0">
                    <span className="block text-sm font-semibold tracking-[-0.01em] text-ink">
                      {item.title}
                    </span>
                    <span className="mt-[3px] block text-[12.5px] leading-normal text-teal-dim">
                      {item.description}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
