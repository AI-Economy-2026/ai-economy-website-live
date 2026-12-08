import type { PageData } from './types';

const talk = {
  title: 'Start with a conversation.',
  body: 'Tell us where your business is and where you want it to be. We will tell you honestly where AI fits, and where it does not.',
  label: 'Talk to Sarah',
  href: '/contact',
};

export const strategyPages: PageData[] = [
  {
    path: '/ai-strategy',
    group: 'strategy',
    metaTitle: 'AI strategy and consulting | AIEconomy',
    description:
      'Practical AI strategy for founders, CMOs and operations leaders. Clear plans, stakeholder workshops and activation, led by Sarah Balmer.',
    eyebrow: 'AI strategy and consulting',
    headline: 'AI that works starts with a plan.',
    intro:
      'AI only works when strategy leads. We work directly with founders, CMOs and operations leaders to build clear, practical plans that your team can actually follow.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'Why AIEconomy',
        title: 'Strategy first. Tools second.',
        body: [
          'Most businesses do not need more AI tools. They need to know which problems are worth solving, in what order, and how to bring their people with them.',
          'Sarah Balmer has spent over 25 years in brand, marketing and digital, client and agency side, locally and globally. That experience is the difference between an AI plan that sits in a drawer and one that saves real hours.',
        ],
      },
      {
        kind: 'steps',
        eyebrow: 'Our approach',
        title: 'From discovery to activation.',
        items: [
          { title: 'AI Business Acceleration Discovery', body: 'A focused look at your business, goals and current tools, so decision-makers get a clear view fast.' },
          { title: 'Stakeholder workshops', body: 'We bring the right people into the room to surface the real friction and the real opportunities.' },
          { title: 'Map the opportunities', body: 'A prioritised map of where AI will make a difference, weighed by effort and value.' },
          { title: 'Activate the plan', body: 'We help you put it to work: tools, workflows, training and the change that goes with them.' },
        ],
      },
      {
        kind: 'list',
        eyebrow: 'How we help',
        title: 'Strategy, marketing and brand.',
        items: [
          { title: 'Priority AI diagnostic', body: 'Find out where AI fits in your business, department by department.', href: '/product/priority-ai' },
          { title: 'Marketing consulting', body: 'A marketing plan built around data, creativity and the tools available now.', href: '/ai-strategy/marketing-consulting' },
          { title: 'Brand strategy', body: 'Positioning and story that hold up in a world where AI describes you too.', href: '/ai-strategy/brand-strategy' },
          { title: 'Search visibility', body: 'Make sure customers and AI assistants can find you.', href: '/search-visibility' },
        ],
      },
      {
        kind: 'faq',
        title: 'Questions',
        items: [
          { q: 'We have not started with AI. Is that a problem?', a: 'Not at all. Many of the businesses we work with are just starting. A clear plan early saves a lot of wasted spend later.' },
          { q: 'Do you build things, or just advise?', a: 'Both. We set the strategy and help activate it, from workflows and agents to training your team.' },
          { q: 'Who do you work with?', a: 'Founders, leadership teams, marketing and operations leaders, in businesses of all sizes, globally.' },
        ],
      },
    ],
    cta: talk,
  },
  {
    path: '/ai-strategy/marketing-consulting',
    group: 'strategy',
    metaTitle: 'Marketing consulting | Strategy, data and AI | AIEconomy',
    description:
      'Marketing consulting that combines creativity and data. Clear roadmaps, the right channels and AI where it genuinely helps.',
    eyebrow: 'Marketing consulting',
    headline: 'Creativity and data. Now with AI.',
    intro:
      'We work with your team to get a clear picture of where you are, where you want to be and how you will measure it. Then we build the roadmap to get there.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'A roadmap to growth',
        title: 'Know where you are starting from.',
        body: [
          'Every plan starts with your point of departure, your business objectives and agreed measures of success. With that in place, choosing channels and tactics gets much easier.',
          'AI changes what a small team can do. We build plans that use it where it saves time and money, and keep people where judgement matters.',
        ],
      },
      {
        kind: 'list',
        eyebrow: 'Channels we plan across',
        title: 'The full mix.',
        items: [
          { title: 'Marketing strategy' },
          { title: 'Search visibility and SEO', href: '/search-visibility' },
          { title: 'Website development', href: '/balmer/web-design' },
          { title: 'Social media', href: '/balmer/social-media' },
          { title: 'Email and CRM', href: '/balmer/crm-email' },
          { title: 'Content creation', href: '/balmer/brand-content' },
          { title: 'Paid search and advertising', href: '/balmer/digital-advertising' },
        ],
      },
    ],
    cta: talk,
  },
  {
    path: '/ai-strategy/brand-strategy',
    group: 'strategy',
    metaTitle: 'Brand strategy | Positioning, narrative and identity | AIEconomy',
    description:
      'Brand strategy for founders and leadership teams: purpose, positioning, narrative and identity that perform, for people and for AI.',
    eyebrow: 'Brand strategy',
    headline: 'Brands built to perform.',
    intro:
      'Every successful brand starts with strategic alignment. We work with founders and leadership teams to define what the brand stands for and why it matters.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'Start with strategy',
        title: 'Clarity before creative.',
        body: [
          'Through structured workshops we clarify your purpose, sharpen your positioning and agree what matters most. From there we shape mission, vision, messaging and visual identity.',
          'There is a new audience too. AI assistants now describe your brand to customers. A clear, consistent story makes sure they get it right.',
        ],
      },
      {
        kind: 'steps',
        eyebrow: 'Our process',
        title: 'Six steps to a brand that works.',
        items: [
          { title: 'Unlock the gold', body: 'Find what is already true and distinctive about your business.' },
          { title: 'Who are we talking to?', body: 'Map your audiences and what they need from you.' },
          { title: 'Get an edge', body: 'Define the position that sets you apart from competitors.' },
          { title: 'Build a platform', body: 'Mission, vision, values and brand architecture.' },
          { title: 'Say it with purpose', body: 'A narrative people remember, from elevator pitch to homepage headline.' },
          { title: 'Bring structure to scale', body: 'Guidelines and tools so the brand holds together as you grow.' },
        ],
      },
    ],
    cta: talk,
  },
];
