import { buildMetadata } from '@/lib/seo';
import { Hero, Shell, Cta } from '@/components/site/PageView';
import { ArticleList } from '@/components/site/Articles';
import { articlesIn } from '@/content/articles';

export const metadata = buildMetadata({
  title: 'The Balmer decade | Balmer Agency | AIEconomy',
  description: 'The people, campaigns and moments from Balmer Agency’s first ten years.',
  canonical: 'https://aieconomy.ai/balmer/decade',
});

export default function Page() {
  return (
    <Shell group="balmer">
      <Hero
        eyebrow="The Balmer decade"
        headline="The people behind the work."
        intro="Walks to work, International Women’s Day, campaigns we loved and the moments that shaped Balmer Agency."
      />
      <ArticleList title="From the archive." items={articlesIn('decade')} />
      <Cta cta={{ title: 'From Balmer to AIEconomy.', label: 'See what we do now', href: '/balmer' }} />
    </Shell>
  );
}
