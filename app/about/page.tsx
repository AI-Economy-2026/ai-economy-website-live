import { staticPage } from '@/lib/routes';
import { PageView } from '@/components/site/PageView';

const { page, metadata: m } = staticPage('/about');
export const metadata = m;

export default function Page() {
  return <PageView page={page} />;
}
