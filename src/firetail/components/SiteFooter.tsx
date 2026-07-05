import type { FormEvent } from 'react';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../content';
import firetailMark from '../assets/firetail-mark.png';

/**
 * Footer: brand block with newsletter signup + socials, three link columns,
 * and the legal bar with the SOC 2 badge.
 */
export function SiteFooter() {
  const onSubscribe = (event: FormEvent<HTMLFormElement>) => {
    // Newsletter backend is out of scope for the landing page recreation.
    event.preventDefault();
  };

  return (
    <footer className="border-t border-white/8 bg-canvas pb-10 pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap justify-between gap-12">
          {/* Brand block */}
          <div className="max-w-[340px] flex-[1_1_300px]">
            <div className="flex items-center gap-0.5">
              <span className="inline-flex size-6 items-center justify-center">
                <img src={firetailMark} alt="" className="block size-5 object-contain" />
              </span>
              <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                <span className="text-accent">Fire</span>Tail
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Stay informed about FireTail and AI security with the FireTail newsletter:
            </p>
            <form onSubmit={onSubscribe} className="mt-[18px] flex max-w-[320px] gap-2">
              <input
                type="email"
                id="newsletter-email"
                name="email"
                autoComplete="email"
                placeholder="Work email"
                aria-label="Work email"
                className="h-10 min-w-0 flex-1 rounded-[9px] border border-white/12 bg-white/4 px-3 text-sm text-ink outline-none transition-[border-color,background-color] duration-150 focus:border-accent focus:bg-white/6"
              />
              <button
                type="submit"
                className="h-10 cursor-pointer whitespace-nowrap rounded-[9px] bg-accent px-4 text-sm font-semibold text-[#0A0A0B] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-accent-hover"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 max-w-[340px] text-[10px] leading-normal text-faint">
              FireTail needs the contact information you provide to us to contact you about our
              products and services. You may unsubscribe from these communications at any time.
              For information on how to unsubscribe, as well as our privacy practices and
              commitment to protecting your privacy, please review our Privacy Policy.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <SocialLink href={SOCIAL_LINKS.youtube} label="YouTube">
                <YouTubeIcon />
              </SocialLink>
              <SocialLink href={SOCIAL_LINKS.linkedin} label="LinkedIn">
                <LinkedInIcon />
              </SocialLink>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="min-w-[150px]">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                {column.heading}
              </div>
              <div className="flex flex-col gap-[11px]">
                {column.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-body transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Legal bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/7 pt-6">
          <div className="text-[13px] text-faint">
            © 2021-2026 FireTail Inc &amp; subsidiaries, DBA FireTail (TM) at FireTail.ai
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {['Privacy', 'Terms', 'Responsible Disclosures'].map((label) => (
              <a
                key={label}
                href="#"
                className="text-[13px] text-muted transition-colors hover:text-accent"
              >
                {label}
              </a>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-white/10 px-2.5 py-[5px] font-mono text-[11px] text-muted">
              <span className="size-1.5 rounded-full bg-success" />
              SOC 2 Type II
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-9 items-center justify-center rounded-[9px] border border-white/12 bg-white/3 text-body transition-[color,border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-accent/45 hover:bg-white/6 hover:text-accent"
    >
      {children}
    </a>
  );
}

/* Filled brand glyphs from the prototype (lucide's brand icons are deprecated). */

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.39.53A3 3 0 0 0 .5 6.2 31.1 31.1 0 0 0 0 12a31.1 31.1 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.89.53 9.39.53 9.39.53s7.5 0 9.39-.53a3 3 0 0 0 2.11-2.12A31.1 31.1 0 0 0 24 12a31.1 31.1 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" />
    </svg>
  );
}
