import { articleRoute } from '@/lib/routes';

const r = articleRoute('decade');
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
