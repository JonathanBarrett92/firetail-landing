# FireTail Landing Page Redesign

A single-page developer showcase built with **React 19, TypeScript, Tailwind CSS v4 and Vite**, documented here as an example of how I would approach updating [FireTail](https://firetail.ai)'s landing page: Visual intention, reactive, product-led page with a focus on whitespacing, typography, smooth components, motion and a 100/100 Lighthouse Performance score. Written by me but also using Claude Code as a tool to accelerate development, but all started with a design process, intention and a holistic look at the product, the website and a fundamental understanding of the technology that drives it.

## Tech stack

| Dependency | Role |
| --- | --- |
| [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) | UI components, strictly typed |
| [Vite 8](https://vite.dev) | Dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling, via `@tailwindcss/vite` |
| [lucide-react](https://lucide.dev) | Icon set |
| [clsx](https://github.com/lukeed/clsx) | Conditional class names |

## Getting started

Requires **Node.js 20.19+ (or 22.12+)** and npm.

```bash
# install dependencies
npm install

# start the dev server → http://localhost:5173
npm run dev

# type-check and build for production → dist/
npm run build

# preview the production build → http://localhost:4173
npm run preview
```

## Project structure

```
src/
├─ main.tsx                 # entry point
├─ App.tsx                  # mounts <LandingPage />
└─ firetail/
   ├─ LandingPage.tsx       # page assembly; owns the accent CSS variable
   ├─ content.ts            # all copy and data, separated from markup
   ├─ components/           # one component per page section
   │  ├─ console/           # live dashboard (stat tiles, chart, feed)
   │  └─ ui/                # shared primitives (buttons, headings, reveals)
   ├─ hooks/                # useLiveDashboard, useAutoCarousel, useReveal, …
   └─ assets/               # images (logo, avatars, article thumbnails)
```


I would prefer if you built the website to get a feel for it yourself but it's also available on [Github Pages](https://jonathanbarrett92.github.io/firetail-landing/) and I've also provided a static screenshot image preview below.

<strong>Website Static Image Preview:</strong>

![Full-page static screenshot of the FireTail landing page](docs/full-page.png)


## Design decisions

### Visuals with Intention

The hero leads with a live **"AI Security Console"** rather than a static product screenshot. I tried to give a better product feel with motion added to the landing visual to capture intention of the product and try to convey better meaning than the previous screenshot on the page so it reads like a real monitoring tool and security dashboard. I moved the awards to the top and linked them to their respective award pages to immediately give confidence to a potential customer right away on reaching the landing page. I gave a lot of attention to detail when switching tabs or advancing slides by adding opacity transitions and ensuring all cards, tabs, etc. render in smoothly.

### CTAs, Copywriting and Visual Hierarchy

I've worked on directing clear intention at the calls to action around the page. Emphasis on the primary CTA buttons chosen at clear visual resting points as you scan down the page with added lower-commitment based CTAs to capture those unsure of their commitment to the product before visiting (Start Free Trial button with reassurance below 14-day free trial - full coverage, etc.). The copy itself is left essentially unchanged with changes directed typographically: key phrases are pulled out in the accent colour (*"In 15 minutes."*, *"amazing partners"*), and choices to typographical styling are given visual hierarchy instead. 


### No layout shift from stateful components, Performance and SEO

Some components whose content changed sometimes resizes the page and moves the visitor's scroll position around when being used. I changed this in the updated version with stacked grid cells so each panel or slide in for example the *Built for every team* section. This affects Google's Lighthouse Score which is an auditing tool and can be a decider in how well your page ranks on Google's search engine. I added a robots.txt, labelled ARIA landmarks and controls with alt text throughout the page for both accessibility and SEO scoring, resulting in a very high overall score for Google Lighthouse.

| Performance | Accessibility | Best Practices | SEO |
| :---------: | :-----------: | :------------: | :-: |
|   **100**   |    **96**     |    **100**     | **100** |

| First Contentful Paint | Largest Contentful Paint | Total Blocking Time | Cumulative Layout Shift | Speed Index |
| :--: | :--: | :--: | :--: | :--: |
| 0.4 s | 0.7 s | 20 ms | 0.017 | 0.5 s |

![Lighthouse results](docs/lighthouse.png)

The remaining accessibility points are deliberate: a handful of muted-text shades (mono section labels, the tiny footer disclaimer) sit just under the WCAG AA contrast ratio. They are part of the design's visual hierarchy, and every one is duplicated by higher-contrast content elsewhere on the page.


