import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { articleBase, articleHref, type Article } from '@/content/articles';
import { Cta, Shell } from './PageView';

const fmt = (d: string, lang: 'en' | 'zh' = 'en') =>
  new Date(d + 'T00:00:00').toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export function ArticleList({ items, title = 'Articles', id }: { items: Article[]; title?: string; id?: string }) {
  const years = Array.from(new Set(items.map((a) => a.date.slice(0, 4))));
  return (
    <section id={id} className="scroll-mt-32 bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <h2 className="mb-12 text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-[-0.035em]">{title}</h2>
        {years.map((y) => (
          <div key={y} className="grid gap-4 border-t border-black/10 py-8 md:grid-cols-[1fr_5fr]">
            <p className="text-sm font-semibold text-black/40">{y}</p>
            <ul>
              {items
                .filter((a) => a.date.startsWith(y))
                .map((a) => (
                  <li key={a.slug}>
                    <Link href={articleHref(a)} className="group flex items-start justify-between gap-6 py-3" lang={a.lang === 'zh' ? 'zh' : undefined}>
                      <span>
                        <span className="block text-lg font-semibold tracking-[-0.015em] text-black group-hover:underline">{a.title}</span>
                        {a.excerpt && <span className="mt-1 line-clamp-2 block text-[15px] text-black/50">{a.excerpt}</span>}
                      </span>
                      <ChevronRight className="mt-1.5 h-4 w-4 shrink-0 text-black/30 group-hover:text-black" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const backLabel: Record<Article['section'], string> = {
  resources: 'Resources',
  insights: 'Balmer insights',
  decade: 'The Balmer decade',
};

const groupFor = { resources: 'resources', insights: 'balmer', decade: 'balmer' } as const;

const ctaFor: Record<Article['section'], { title: string; body: string; label: string; href: string }> = {
  resources: {
    title: 'Want help putting this to work?',
    body: 'Talk to us about search visibility and AI strategy for your business.',
    label: 'Talk to us',
    href: '/contact',
  },
  insights: {
    title: 'Need a hand with your marketing?',
    body: 'Balmer services are now part of AIEconomy.',
    label: 'Explore Balmer',
    href: '/balmer',
  },
  decade: {
    title: 'From Balmer to AIEconomy.',
    body: 'See what we do now.',
    label: 'Explore',
    href: '/balmer',
  },
};

export function ArticleView({ article }: { article: Article }) {
  const zh = article.lang === 'zh';
  return (
    <Shell group={groupFor[article.section]}>
      <article lang={zh ? 'zh' : 'en'} className="mx-auto max-w-[720px] px-6 pb-24 pt-16 md:pt-24">
        <Link href={articleBase[article.section]} className="mb-10 inline-flex items-center gap-1 text-sm text-black/50 hover:text-black">
          <ChevronLeft className="h-4 w-4" />
          {backLabel[article.section]}
        </Link>
        <p className="text-sm text-black/45">{fmt(article.date, article.lang)}</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-black">
          {article.title}
        </h1>
        <div className="mt-12 space-y-5 text-[18px] leading-[1.7] text-black/75">
          {renderBlocks(article.blocks)}
        </div>
      </article>
      <Cta cta={ctaFor[article.section]} />
    </Shell>
  );
}

function renderBlocks(blocks: Article['blocks']) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${k}`} className="list-disc space-y-2 pl-6 marker:text-black/30">
          {list.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  blocks.forEach(([t, x], i) => {
    if (t === 'li') {
      list.push(x);
      return;
    }
    flush(i);
    if (t === 'h2') out.push(<h2 key={i} className="!mt-12 text-[28px] font-bold leading-tight tracking-[-0.03em] text-black">{x}</h2>);
    else if (t === 'h3') out.push(<h3 key={i} className="!mt-9 text-[22px] font-semibold tracking-[-0.02em] text-black">{x}</h3>);
    else out.push(<p key={i}>{x}</p>);
  });
  flush(blocks.length);
  return out;
}
