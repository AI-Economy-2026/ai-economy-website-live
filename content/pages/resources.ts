import type { PageData } from './types';

const book = {
  title: 'Book Sarah to speak.',
  body: 'Conferences, leadership events, association days and team sessions. Tell us about your audience.',
  label: 'Get in touch',
  href: '/contact',
};

export const resourcePages: PageData[] = [
  {
    path: '/resources',
    group: 'resources',
    metaTitle: 'Resources | Speaking, press and articles | AIEconomy',
    description: 'Sarah Balmer’s speaking and appearances, press coverage and articles on AI, search visibility and SEO.',
    eyebrow: 'Resources',
    headline: 'Talks, press and practical reading.',
    intro: 'Where Sarah has spoken, what has been written, and our guides on AI, search and SEO.',
    sections: [
      {
        kind: 'list',
        eyebrow: 'Explore',
        title: 'Start here.',
        items: [
          { title: 'Speaking and appearances', body: 'Conferences, panels, interviews and events.', href: '/resources/speaking' },
          { title: 'Press', body: 'Coverage of Sarah, Balmer Agency and AIEconomy.', href: '/resources/press' },
          { title: 'AI That Works, the podcast', body: 'Sarah talks with leaders using AI in real ways: practical tools, implementation lessons and what is working.' },
        ],
      },
    ],
  },
  {
    path: '/resources/speaking',
    group: 'resources',
    metaTitle: 'Sarah Balmer speaking and appearances | AI keynote speaker | AIEconomy',
    description:
      'Sarah Balmer speaks on AI strategy, AI in the workplace and AI search visibility. Past events include HRFutureFest Australia, HR Directors Circle, WCRA NSW, HVIA and TruckShow X.',
    eyebrow: 'Speaking and appearances',
    headline: 'Sarah Balmer on stage.',
    intro:
      'Sarah speaks to leaders about what AI means for their business: where it fits, how to bring people with you, and how customers now find you. Practical, honest and grounded in real work.',
    sections: [
      {
        kind: 'list',
        eyebrow: 'Topics',
        title: 'What Sarah talks about.',
        items: [
          { title: 'AI strategy for leaders', body: 'Where AI fits, what to do first and how to avoid expensive detours.' },
          { title: 'AI and the workforce', body: 'Bringing teams with you, training and change.' },
          { title: 'The future of search', body: 'How AI assistants are changing how customers find businesses.' },
        ],
      },
      {
        kind: 'list',
        eyebrow: 'Events',
        title: 'Where Sarah has spoken.',
        items: [
          { title: 'TruckShow X', meta: '2026', body: 'Moderated the TruckGPT session.' },
          { title: 'HRFutureFest Australia', body: 'Speaker.' },
          { title: 'HR Directors Circle', body: 'Speaker.' },
          { title: 'Event at The Ritz-Carlton', body: 'Speaker, alongside speakers from Amazon and NAB.' },
          { title: 'WCRA NSW', body: 'Speaker.' },
          { title: 'Heavy Vehicle Industry Australia (HVIA)', body: 'Speaker.' },
        ],
      },
      {
        kind: 'list',
        eyebrow: 'Interviews',
        title: 'Appearances.',
        items: [
          {
            title: 'All About AI interview',
            body: 'Sarah on how AI productivity tools help us rethink work life.',
            href: 'https://www.allaboutai.com/interviews/sarah-balmer-ai-productivity-tools-work-life/',
            external: true,
          },
          {
            title: 'Mediaweek profile',
            meta: '2021',
            body: 'From Collingwood to China: how Balmer Agency doubled billings.',
            href: 'https://mediaweek.com.au/business/from-collingwood-to-china-how-the-balmer-agency-has-doubled-billings',
            external: true,
          },
        ],
      },
    ],
    cta: book,
  },
  {
    path: '/resources/press',
    group: 'resources',
    metaTitle: 'Press | Sarah Balmer, Balmer Agency and AIEconomy',
    description: 'Press coverage of Sarah Balmer, Balmer Agency and AIEconomy.',
    eyebrow: 'Press',
    headline: 'In the press.',
    intro: 'Coverage of Sarah Balmer, Balmer Agency and AIEconomy. For media enquiries, get in touch.',
    sections: [
      {
        kind: 'list',
        eyebrow: 'Coverage',
        title: 'Articles and interviews.',
        items: [
          {
            title: 'Mediaweek: From Collingwood to China',
            meta: 'August 2021',
            body: 'A profile of Sarah Balmer and how Balmer Agency doubled billings.',
            href: 'https://mediaweek.com.au/business/from-collingwood-to-china-how-the-balmer-agency-has-doubled-billings',
            external: true,
          },
          {
            title: 'All About AI interview',
            body: 'Sarah on how AI productivity tools help us rethink work life.',
            href: 'https://www.allaboutai.com/interviews/sarah-balmer-ai-productivity-tools-work-life/',
            external: true,
          },
        ],
      },
    ],
    cta: { title: 'Media enquiries.', label: 'Contact us', href: '/contact' },
  },
  {
    path: '/about',
    group: 'about',
    metaTitle: 'About Sarah Balmer | AI strategist, speaker and founder | AIEconomy',
    description:
      'Sarah Balmer is an AI strategist, trainer and speaker, and founder of AIEconomy and Balmer Agency, with over 25 years in brand, marketing and digital.',
    eyebrow: 'About',
    headline: 'Sarah Balmer. Making AI make sense.',
    intro:
      'Over the past two decades I have worked across brand, marketing and digital to help leaders move with more clarity and less noise. Today, I focus on making AI make sense, and making it work.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'AI strategist. Balmer Agency founder.',
        title: 'Building an AI economy.',
        body: [
          'I have worked inside fast-paced teams, client and agency side, locally and globally. From B2B to B2C, I know what it takes to move ideas from strategy to execution, and how AI can speed up what works without breaking what matters.',
          'I founded Balmer Agency in 2014 and started building AI products in late 2022. AIEconomy brings it together: search visibility, AI strategy and consulting, and products like Priority AI.',
          'Work smarter. Save time. Cut costs. Grow with confidence.',
        ],
      },
      {
        kind: 'list',
        eyebrow: 'More',
        title: 'Keep exploring.',
        items: [
          { title: 'Speaking and appearances', href: '/resources/speaking' },
          { title: 'Balmer Agency', href: '/balmer/about' },
          { title: 'Sarah on LinkedIn', href: 'https://www.linkedin.com/in/sarahbalmer/', external: true },
        ],
      },
    ],
    cta: { title: 'Work with Sarah.', label: 'Get in touch', href: '/contact' },
  },
];
