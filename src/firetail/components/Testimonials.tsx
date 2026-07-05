import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Testimonial } from '../content';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { cn } from '../lib/cn';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const AUTO_ADVANCE_MS = 5200;

interface TestimonialsProps {
  items: Testimonial[];
}

/**
 * "Hear what our amazing partners say" — one-card carousel. All slides are
 * stacked in a single grid cell (equal height, no layout jump) and crossfade;
 * it auto-advances, pauses on hover, and supports arrows + dot jumps with
 * wrap-around.
 */
export function Testimonials({ items }: TestimonialsProps) {
  const { index, goTo, next, prev, pause, resume } = useAutoCarousel(items.length, AUTO_ADVANCE_MS);

  return (
    <section id="proof" className="scroll-mt-[72px] border-y border-white/6 bg-canvas-alt py-26">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          eyebrow="Customers & partners"
          title={
            <>
              Hear what our <span className="text-accent">amazing partners</span> say
            </>
          }
        />

        <Reveal className="mt-11">
          <div onMouseEnter={pause} onMouseLeave={resume}>
            <div className="relative overflow-hidden rounded-3xl border border-white/11 bg-canvas p-[clamp(28px,4vw,44px)] shadow-[0_24px_60px_-44px_rgba(0,0,0,.7)] transition-[border-color,box-shadow] duration-300 hover:border-white/17 hover:shadow-[0_30px_70px_-40px_rgba(0,0,0,.8)]">
              <div className="grid">
                {items.map((item, i) => (
                  <TestimonialSlide key={item.name} item={item} active={i === index} />
                ))}
              </div>
            </div>

            <div className="mt-[26px] flex items-center justify-center gap-[22px]">
              <CarouselArrow direction="prev" onClick={prev} />
              {/* role="group" (APG grouped-carousel pattern), not "tablist":
                  tablist requires role="tab" children, and the slides here are
                  articles rather than tabpanels. */}
              <div
                role="group"
                aria-label="Choose testimonial to display"
                className="flex items-center gap-[9px]"
              >
                {items.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`View testimonial ${i + 1} of ${items.length}`}
                    aria-current={i === index || undefined}
                    /* Active dot becomes an elongated dash; width/color set
                       directly (no transition) per the design spec. */
                    className={cn(
                      'block h-[9px] flex-none cursor-pointer rounded-full',
                      i === index ? 'w-[30px] bg-accent' : 'w-[9px] bg-white/28',
                    )}
                  />
                ))}
              </div>
              <CarouselArrow direction="next" onClick={next} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TestimonialSlide({ item, active }: { item: Testimonial; active: boolean }) {
  return (
    <article
      aria-hidden={!active}
      className={cn(
        'flex min-w-0 flex-col justify-between transition-opacity duration-[450ms] [grid-area:1/1]',
        active ? 'z-[2] opacity-100' : 'pointer-events-none z-[1] opacity-0',
      )}
    >
      <div>
        <div className="h-[26px] font-serif text-[52px] leading-[0.5] text-accent" aria-hidden>
          “
        </div>
        <h3 className="mt-[18px] text-[clamp(20px,2.4vw,25px)] font-semibold leading-tight tracking-[-0.02em] text-ink [text-wrap:balance]">
          {item.heading}
        </h3>
        <p className="mt-3.5 text-[clamp(14.5px,1.4vw,16px)] leading-[1.62] text-teal-soft [text-wrap:pretty]">
          {item.quote}
        </p>
      </div>
      <div>
        <hr className="mb-5 mt-[26px] border-0 border-t border-white/10" />
        <div className="flex items-center gap-3.5">
          <img
            src={item.avatar}
            alt={item.name}
            className="size-[52px] flex-none rounded-full border-2 border-accent/55 object-cover shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]"
          />
          <div className="min-w-0">
            <div className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
              {item.name}
            </div>
            <div className="mt-0.5 text-[13px] text-teal-mute">{item.role}</div>
            {item.credential && (
              <div className="mt-[5px] font-mono text-[11px] tracking-[0.03em] text-accent-soft">
                {item.credential}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function CarouselArrow({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous testimonial' : 'Next testimonial'}
      className="inline-flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/4 text-[#D4D4D8] transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-px hover:border-accent/55 hover:bg-accent/16 hover:text-ink"
    >
      <Icon size={18} strokeWidth={2.2} />
    </button>
  );
}
