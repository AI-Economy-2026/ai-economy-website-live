export type NavLink = { label: string; href: string; external?: boolean };
export type NavColumn = { title: string; href?: string; links: NavLink[] };
export type NavMenu = { label: string; columns: NavColumn[] };
export type NavItem = { label: string; href: string } | NavMenu;

export const exploreMenu: NavMenu = {
  label: 'Explore',
  columns: [
    {
      title: 'Search visibility',
      href: '/search-visibility',
      links: [
        { label: 'AI search audit', href: '/search-visibility/ai-search-audit' },
        { label: 'Site readiness', href: '/search-visibility/site-readiness' },
        { label: 'Prompt tracking', href: '/search-visibility/prompt-tracking' },
        { label: 'AI shopping', href: '/search-visibility/ai-shopping' },
        { label: 'AI ads', href: '/search-visibility/ai-ads' },
        { label: 'SEO', href: '/search-visibility/seo' },
        { label: 'Industries', href: '/search-visibility#industries' },
      ],
    },
    {
      title: 'AI strategy and consulting',
      href: '/ai-strategy',
      links: [
        { label: 'AI strategy', href: '/ai-strategy' },
        { label: 'Marketing consulting', href: '/ai-strategy/marketing-consulting' },
        { label: 'Brand strategy', href: '/ai-strategy/brand-strategy' },
        { label: 'Priority AI diagnostic', href: '/product/priority-ai' },
      ],
    },
    {
      title: 'Balmer',
      href: '/balmer',
      links: [
        { label: 'Web design', href: '/balmer/web-design' },
        { label: 'Social media', href: '/balmer/social-media' },
        { label: 'Advertising', href: '/balmer/digital-advertising' },
        { label: 'CRM and email', href: '/balmer/crm-email' },
        { label: 'Chinese marketing', href: '/balmer/chinese-marketing' },
        { label: 'Export marketing', href: '/balmer/export-marketing' },
      ],
    },
  ],
};

export const productsMenu: NavMenu = {
  label: 'Products',
  columns: [
    {
      title: 'Products',
      links: [
        { label: 'Priority AI', href: '/product/priority-ai' },
        { label: 'AI Toolkit', href: '/product/ai-toolkit' },
        { label: 'Prolinks', href: '/product/prolinks' },
        { label: 'Parently', href: 'https://parently.ai/', external: true },
      ],
    },
  ],
};

export const globalNav: NavItem[] = [
  exploreMenu,
  productsMenu,
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
];

export type LocalGroup = 'search' | 'strategy' | 'balmer' | 'resources' | 'about';

export const localNav: Record<LocalGroup, { title: string; href: string; links: NavLink[] }> = {
  search: {
    title: 'Search visibility',
    href: '/search-visibility',
    links: [
      { label: 'Overview', href: '/search-visibility' },
      { label: 'Audit', href: '/search-visibility/ai-search-audit' },
      { label: 'Site readiness', href: '/search-visibility/site-readiness' },
      { label: 'Prompt demand', href: '/search-visibility/prompt-demand' },
      { label: 'Tracking', href: '/search-visibility/prompt-tracking' },
      { label: 'Citations', href: '/search-visibility/citations' },
      { label: 'Shopping', href: '/search-visibility/ai-shopping' },
      { label: 'Ads', href: '/search-visibility/ai-ads' },
      { label: 'SEO', href: '/search-visibility/seo' },
      { label: 'Industries', href: '/search-visibility#industries' },
    ],
  },
  strategy: {
    title: 'AI strategy',
    href: '/ai-strategy',
    links: [
      { label: 'Overview', href: '/ai-strategy' },
      { label: 'Marketing consulting', href: '/ai-strategy/marketing-consulting' },
      { label: 'Brand strategy', href: '/ai-strategy/brand-strategy' },
      { label: 'Priority AI', href: '/product/priority-ai' },
    ],
  },
  balmer: {
    title: 'Balmer',
    href: '/balmer',
    links: [
      { label: 'Overview', href: '/balmer' },
      { label: 'Web', href: '/balmer/web-design' },
      { label: 'Social', href: '/balmer/social-media' },
      { label: 'Advertising', href: '/balmer/digital-advertising' },
      { label: 'CRM', href: '/balmer/crm-email' },
      { label: 'Chinese', href: '/balmer/chinese-marketing' },
      { label: 'Insights', href: '/balmer/insights' },
      { label: 'The decade', href: '/balmer/decade' },
    ],
  },
  resources: {
    title: 'Resources',
    href: '/resources',
    links: [
      { label: 'Overview', href: '/resources' },
      { label: 'Speaking', href: '/resources/speaking' },
      { label: 'Press', href: '/resources/press' },
      { label: 'Articles', href: '/resources#articles' },
    ],
  },
  about: {
    title: 'About',
    href: '/about',
    links: [
      { label: 'Sarah Balmer', href: '/about' },
      { label: 'Balmer Agency', href: '/balmer/about' },
      { label: 'Speaking', href: '/resources/speaking' },
    ],
  },
};

export const footerColumns: NavColumn[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Search visibility', href: '/search-visibility' },
      { label: 'AI strategy and consulting', href: '/ai-strategy' },
      { label: 'Balmer services', href: '/balmer' },
      { label: 'Chinese marketing', href: '/balmer/chinese-marketing' },
    ],
  },
  {
    title: 'Products',
    links: productsMenu.columns[0].links,
  },
  {
    title: 'Company',
    links: [
      { label: 'About Sarah', href: '/about' },
      { label: 'Speaking', href: '/resources/speaking' },
      { label: 'Resources', href: '/resources' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of use', href: '/terms' },
    ],
  },
];
