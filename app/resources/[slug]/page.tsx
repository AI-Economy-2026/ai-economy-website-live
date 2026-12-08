import { articleRoute } from '@/lib/routes';

const r = articleRoute('resources');
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
