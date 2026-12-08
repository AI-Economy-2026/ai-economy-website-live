import { buildMetadata } from '@/lib/seo';
import { Hero, Shell, Cta } from '@/components/site/PageView';
import { ArticleList } from '@/components/site/Articles';
import { articlesIn } from '@/content/articles';

export const metadata = buildMetadata({
  title: 'Balmer insights | Social, Chinese digital and advertising guides | AIEconomy',
  description: 'Guides from Balmer Agency on social media, Little Red Book, WeChat, Weibo, KOLs, advertising, email and content.',
  canonical: 'https://aieconomy.ai/balmer/insights',
});

export default function Page() {
  return (
    <Shell group="balmer">
      <Hero
        eyebrow="Balmer insights"
        headline="Guides from the agency floor."
        intro="Practical writing on social, Chinese digital, advertising, email and content, from the Balmer team."
      />
      <ArticleList title="All insights." items={articlesIn('insights')} />
      <Cta cta={{ title: 'Need a hand with your marketing?', label: 'Contact us', href: '/contact' }} />
    </Shell>
  );
}
