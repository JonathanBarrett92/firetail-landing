import { ArrowRight } from 'lucide-react';
import type { Resource } from '../content';
import { ButtonLink } from './ui/ButtonLink';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface ResourceCenterProps {
  articles: Resource[];
}

/** "Resource Center" — three article cards plus a browse-all CTA. */
export function ResourceCenter({ articles }: ResourceCenterProps) {
  return (
    <section id="resources" className="scroll-mt-[72px] py-26">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHeading
          align="center"
          title="Resource Center"
          subtitle="Check the FireTail blog and research documents for up-to-date information."
        />

        <div className="mt-11 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
          {articles.map((article, i) => (
            <Reveal key={article.title} delay={i * 80} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-11 flex justify-center">
          <ButtonLink href="#" variant="ghost" className="font-semibold">
            Browse all articles
            <ArrowRight size={16} strokeWidth={2.2} />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Resource }) {
  return (
    <a
      href={article.url}
      className="card-fill flex h-full flex-col overflow-hidden rounded-2xl border border-white/9 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/42 hover:shadow-card-lift"
    >
      <div className="aspect-video overflow-hidden border-b border-white/7 bg-inset">
        <img src={article.image} alt="" loading="lazy" className="block h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-[22px]">
        <div className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">
          {article.date}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-[1.32] tracking-[-0.01em] text-ink [text-wrap:pretty]">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-body">{article.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-[18px] text-sm font-semibold text-accent">
          Read More
          <ArrowRight size={15} strokeWidth={2.2} />
        </span>
      </div>
    </a>
  );
}
