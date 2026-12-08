import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { PageData, Section, Item } from '@/content/pages/types';
import { GlobalNav } from './GlobalNav';
import { LocalNav } from './LocalNav';
import { SiteFooter } from './SiteFooter';
import type { LocalGroup } from '@/content/navigation';

export function Shell({ group, children }: { group?: LocalGroup; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <GlobalNav />
      <div className="h-12" />
      {group && <LocalNav group={group} />}
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Hero({ eyebrow, headline, intro }: { eyebrow: string; headline: string; intro: string }) {
  return (
    <section className="mx-auto max-w-[1100px] px-6 pb-20 pt-24 md:pb-28 md:pt-32">
      <p className="mb-5 text-[15px] font-semibold text-black/50">{eyebrow}</p>
      <h1 className="max-w-[16ch] text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-black">
        {headline}
      </h1>
      <p className="mt-8 max-w-[42rem] text-[clamp(1.15rem,1.8vw,1.5rem)] leading-[1.45] tracking-[-0.01em] text-black/60">
        {intro}
      </p>
    </section>
  );
}

function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div>
      {eyebrow && <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-black/40">{eyebrow}</p>}
      <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em] text-black">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-black/55">{intro}</p>}
    </div>
  );
}

function ItemRow({ item, index }: { item: Item; index?: number }) {
  const inner = (
    <div className="flex items-start gap-6 py-6">
      {index !== undefined && (
        <span className="w-8 shrink-0 pt-1 text-sm font-semibold tabular-nums text-black/30">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      <div className="flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-black">{item.title}</h3>
          {item.meta && <span className="text-sm text-black/40">{item.meta}</span>}
        </div>
        {item.body && <p className="mt-1.5 text-[17px] leading-relaxed text-black/55">{item.body}</p>}
      </div>
      {item.href &&
        (item.external ? (
          <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-black/30 transition group-hover:text-black" />
        ) : (
          <ChevronRight className="mt-1.5 h-5 w-5 shrink-0 text-black/30 transition group-hover:translate-x-0.5 group-hover:text-black" />
        ))}
    </div>
  );
  if (!item.href) return <li className="border-t border-black/10 first:border-t-0">{inner}</li>;
  return (
    <li className="border-t border-black/10 first:border-t-0">
      <Link
        href={item.href}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        className="group block"
      >
        {inner}
      </Link>
    </li>
  );
}

export function SectionView({ section }: { section: Section }) {
  switch (section.kind) {
    case 'statement':
      return (
        <div className="grid gap-10 md:grid-cols-[5fr_6fr] md:gap-20">
          <SectionHead eyebrow={section.eyebrow} title={section.title} />
          <div className="space-y-5 pt-1 text-[19px] leading-[1.6] text-black/65">
            {section.body?.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      );
    case 'list':
      return (
        <div id={section.id} className="grid scroll-mt-32 gap-10 md:grid-cols-[5fr_6fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
          </div>
          <ul>
            {section.items.map((item) => (
              <ItemRow key={item.title} item={item} />
            ))}
          </ul>
        </div>
      );
    case 'steps':
      return (
        <div className="grid gap-10 md:grid-cols-[5fr_6fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
          </div>
          <ol>
            {section.items.map((item, i) => (
              <ItemRow key={item.title} item={item} index={i} />
            ))}
          </ol>
        </div>
      );
    case 'faq':
      return (
        <div className="grid gap-10 md:grid-cols-[5fr_6fr] md:gap-20">
          <SectionHead title={section.title ?? 'Questions'} />
          <div>
            {section.items.map((f) => (
              <details key={f.q} className="group border-t border-black/10 py-5 first:border-t-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold tracking-[-0.02em] text-black">
                  {f.q}
                  <span className="text-2xl font-light text-black/40 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[17px] leading-relaxed text-black/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      );
    case 'quote':
      return (
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-snug tracking-[-0.03em]">“{section.text}”</blockquote>
          <figcaption className="mt-5 text-black/50">{section.by}</figcaption>
        </figure>
      );
  }
}

export function Cta({ cta }: { cta: NonNullable<PageData['cta']> }) {
  return (
    <section className="bg-[#111111] text-white">
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">
        <h2 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em]">{cta.title}</h2>
        {cta.body && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">{cta.body}</p>}
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/85"
          >
            {cta.label}
            <ChevronRight className="h-4 w-4" />
          </Link>
          {cta.secondary && (
            <Link href={cta.secondary.href} className="inline-flex items-center gap-1 text-[15px] font-medium text-white/80 hover:text-white">
              {cta.secondary.label}
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function PageView({ page, children }: { page: PageData; children?: React.ReactNode }) {
  return (
    <Shell group={page.group}>
      <Hero eyebrow={page.eyebrow} headline={page.headline} intro={page.intro} />
      {page.sections.map((s, i) => (
        <section key={i} className={i % 2 === 0 ? 'bg-[#F5F5F7]' : 'bg-white'}>
          <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
            <SectionView section={s} />
          </div>
        </section>
      ))}
      {children}
      {page.cta && (
        <Cta
          cta={
            page.cta.href === '/contact'
              ? { ...page.cta, href: `/contact?enquiry=${page.path.split('/').filter(Boolean).join('-')}` }
              : page.cta
          }
        />
      )}
    </Shell>
  );
}
