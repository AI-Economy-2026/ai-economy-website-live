import type { MetadataRoute } from 'next';
import { globalSEO } from '@/content/seo/global';
import { products } from '@/content/products';
import { allPages } from '@/content/pages';
import { articles, articleHref } from '@/content/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = globalSEO.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/product/ai-toolkit`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/product/ai-toolkit/tools`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products
    .filter((p) => !p.externalLink && p.id !== 'ai-toolkit')
    .map((p) => ({
      url: `${base}/product/${p.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  const pageRoutes: MetadataRoute.Sitemap = allPages.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p.path.split('/').length === 2 ? 0.9 : 0.7,
  }));

  const listRoutes: MetadataRoute.Sitemap = ['/balmer/insights', '/balmer/decade'].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}${encodeURI(articleHref(a))}`,
    lastModified: new Date(a.date),
    changeFrequency: 'yearly',
    priority: 0.4,
  }));

  return [...staticRoutes, ...productRoutes, ...pageRoutes, ...listRoutes, ...articleRoutes];
}
