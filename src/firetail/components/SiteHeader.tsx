import type { MouseEvent } from 'react';
import { NAV_LINKS, SOLUTIONS } from '../content';
import firetailLogo from '../assets/firetail-logo.png';
import { ButtonLink } from './ui/ButtonLink';
import { SolutionsMenu } from './SolutionsMenu';

/** Placeholder links ("#") shouldn't scroll the page to the top. */
function preventPlaceholderJump(event: MouseEvent<HTMLAnchorElement>) {
  if (event.currentTarget.getAttribute('href') === '#') event.preventDefault();
}

/**
 * Sticky top navigation: wordmark, primary nav (with the Solutions mega-menu)
 * and the sign-in / demo actions. The sticky positioning itself lives in
 * LandingPage so the header and webinar banner stick as one unit.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-white/8 bg-[rgba(7,31,32,.72)] backdrop-blur-[14px]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={firetailLogo} alt="FireTail" className="block h-[30px] w-auto" />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          <SolutionsMenu items={SOLUTIONS} />
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={preventPlaceholderJump}
              className="text-sm font-medium text-body transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#"
            onClick={preventPlaceholderJump}
            className="px-2 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-ink"
          >
            Sign in
          </a>
          <ButtonLink href="#cta" size="sm">
            Schedule a demo
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
