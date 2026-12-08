import { articleRoute } from '@/lib/routes';

const r = articleRoute('insights');
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
