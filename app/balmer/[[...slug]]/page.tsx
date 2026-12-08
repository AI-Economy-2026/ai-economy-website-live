import { catchAllRoute } from '@/lib/routes';

const r = catchAllRoute('/balmer');
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
