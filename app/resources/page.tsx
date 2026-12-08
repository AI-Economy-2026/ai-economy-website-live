import { staticPage } from '@/lib/routes';
import { PageView } from '@/components/site/PageView';
import { ArticleList } from '@/components/site/Articles';
import { articlesIn } from '@/content/articles';

const { page, metadata: m } = staticPage('/resources');
export const metadata = m;

export default function Page() {
  return (
    <PageView page={page}>
      <ArticleList id="articles" title="AI, search and SEO articles." items={articlesIn('resources')} />
    </PageView>
  );
}
