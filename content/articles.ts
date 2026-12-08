import raw from './generated/articles.json';

export type Block = [string, string];
export type Article = {
  slug: string;
  oldSlug: string;
  section: 'resources' | 'insights' | 'decade';
  lang: 'en' | 'zh';
  title: string;
  date: string;
  excerpt: string;
  blocks: Block[];
};

export const articles = (raw as Article[]).sort((a, b) => b.date.localeCompare(a.date));

export const articleBase: Record<Article['section'], string> = {
  resources: '/resources',
  insights: '/balmer/insights',
  decade: '/balmer/decade',
};

export function articlesIn(section: Article['section']) {
  return articles.filter((a) => a.section === section);
}

export function getArticle(section: Article['section'], slug: string) {
  return articles.find((a) => a.section === section && a.slug === slug);
}

export function articleHref(a: Article) {
  return `${articleBase[a.section]}/${a.slug}`;
}
