import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { getPage, paramsFor } from '@/content/pages';
import { PageView } from '@/components/site/PageView';
import { ArticleView } from '@/components/site/Articles';
import { articlesIn, getArticle, articleHref, type Article } from '@/content/articles';

const SITE = 'https://aieconomy.ai';

type SlugParams = { params: Promise<{ slug?: string[] }> };

export function catchAllRoute(prefix: string) {
  const pathOf = (slug?: string[]) => (slug?.length ? `${prefix}/${slug.join('/')}` : prefix);
  return {
    generateStaticParams: () => paramsFor(prefix),
    generateMetadata: async ({ params }: SlugParams) => {
      const page = getPage(pathOf((await params).slug));
      if (!page) return {};
      return buildMetadata({ title: page.metaTitle, description: page.description, canonical: SITE + page.path });
    },
    Page: async ({ params }: SlugParams) => {
      const page = getPage(pathOf((await params).slug));
      if (!page) notFound();
      return <PageView page={page} />;
    },
  };
}

export function staticPage(path: string) {
  const page = getPage(path);
  if (!page) throw new Error(`Missing page ${path}`);
  return {
    page,
    metadata: buildMetadata({ title: page.metaTitle, description: page.description, canonical: SITE + page.path }),
  };
}

type ArticleParams = { params: Promise<{ slug: string }> };

export function articleRoute(section: Article['section']) {
  return {
    generateStaticParams: () => articlesIn(section).map((a) => ({ slug: a.slug })),
    generateMetadata: async ({ params }: ArticleParams) => {
      const a = getArticle(section, decodeURIComponent((await params).slug));
      if (!a) return {};
      return buildMetadata({ title: `${a.title} | AIEconomy`, description: a.excerpt || a.title, canonical: SITE + articleHref(a) });
    },
    Page: async ({ params }: ArticleParams) => {
      const a = getArticle(section, decodeURIComponent((await params).slug));
      if (!a) notFound();
      return <ArticleView article={a} />;
    },
  };
}
