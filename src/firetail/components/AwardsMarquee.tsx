import { ArrowUpRight } from 'lucide-react';
import type { Award } from '../content';

interface AwardsMarqueeProps {
  awards: Award[];
}

/**
 * Infinite horizontal marquee of award chips. The track holds two copies of
 * the list and translates -50% over 34s, so the loop is seamless; it pauses
 * on hover. The second copy is aria-hidden so links aren't announced twice.
 */
export function AwardsMarquee({ awards }: AwardsMarqueeProps) {
  return (
    <section className="border-y border-white/6 pb-5 pt-4">
      <div className="mx-auto max-w-[1200px] px-6 py-0.5">
        <div className="mb-[22px] text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          AI Industry Awards &amp; Recognition
        </div>
        {/* -my cancels the py so layout is unchanged; the padding gives the chips
            clip room inside overflow-hidden (fractional heights round the bottom
            edge off, and the hover lift pushes the top edge out). */}
        <div className="-my-1 overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
          <div className="flex w-max gap-3.5 hover:[animation-play-state:paused] motion-safe:animate-marquee">
            {[0, 1].map((copy) =>
              awards.map((award) => (
                <a
                  key={`${copy}-${award.name}`}
                  href={award.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={copy === 1 || undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="flex items-center gap-[9px] whitespace-nowrap rounded-[11px] border border-white/9 bg-white/2 px-[18px] py-[11px] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-accent/45 hover:bg-white/6 hover:shadow-[inset_0_0_8px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"
                >
                  <span className="size-2 flex-none rounded-[2px] bg-accent/80" />
                  <span className="font-mono text-[12.5px] text-[#D4D4D8]">{award.name}</span>
                  <ArrowUpRight size={12} strokeWidth={2} className="ml-0.5 flex-none text-[#8A8A93]" />
                </a>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
