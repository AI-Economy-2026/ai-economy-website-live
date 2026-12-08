import type { PageData } from './types';

const talk = {
  title: 'Find out how you show up.',
  body: 'Tell us about your business and the questions your customers ask. We will show you where you stand in Google and in AI answers, and what to do about it.',
  label: 'Talk to us',
  href: '/contact',
};

const process = {
  kind: 'steps' as const,
  eyebrow: 'How it works',
  title: 'Four steps. No guesswork.',
  items: [
    { title: 'Audit', body: 'We check how Google and the major AI assistants see your business today: what they say, who they recommend instead, and where the gaps are.' },
    { title: 'Implementation plan', body: 'A clear, prioritised plan. What to fix first, what to write, and which third-party sources matter for your category.' },
    { title: 'Fixes', body: 'We do the work. Technical SEO, structured data, content that answers real questions, and the citations AI engines rely on.' },
    { title: 'Monitoring', body: 'We track your visibility across search and AI answers over time, so you can see what moved and why.' },
  ],
};

type Industry = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  why: string[];
  focus: { title: string; body: string }[];
};

const industries: Industry[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare',
    headline: 'When patients ask AI, be the practice it names.',
    intro: 'Patients search symptoms, specialists and clinics before they ever call. More of them now ask an AI assistant first. We help practices show up accurately and responsibly.',
    why: [
      'Health searches carry high trust and high stakes. Search engines and AI assistants are cautious about which sources they repeat, so clear credentials, accurate information and consistent listings matter more here than almost anywhere.',
      'We work within the rules that apply to health advertising and keep claims factual.',
    ],
    focus: [
      { title: 'Practitioner and service pages', body: 'Pages that explain what you treat, who treats it and where, written for patients and structured for machines.' },
      { title: 'Local listings', body: 'Consistent details across Google Business Profile, health directories and maps, location by location.' },
      { title: 'Questions patients ask', body: 'Plain-English answers to the questions that drive bookings, in a format AI assistants can quote.' },
    ],
  },
  {
    slug: 'healthcare/dental',
    name: 'Dental',
    headline: 'Dental search, from Google Maps to ChatGPT.',
    intro: '"Dentist near me" is still a map search. "Is this tooth pain urgent?" is now an AI question. We help clinics win both.',
    why: [
      'Dental is local and competitive. Reviews, opening hours and the treatments listed on your profile decide who gets the call.',
      'AI assistants increasingly answer treatment questions directly and suggest clinics by name. Clinics with clear treatment pages and strong local signals are the ones that get named.',
    ],
    focus: [
      { title: 'Treatment pages', body: 'One clear page per treatment, from check-ups to implants, with honest answers on what to expect.' },
      { title: 'Local profile health', body: 'Accurate profiles for every clinic, with categories, services and photos kept current.' },
      { title: 'Reputation', body: 'A steady, compliant process for reviews, so your profile reflects the care you give.' },
    ],
  },
  {
    slug: 'legal',
    name: 'Legal',
    headline: 'Be the firm AI recommends when it matters.',
    intro: 'People facing a legal problem want answers fast. They search, then they ask AI who to call. We help firms be found, understood and trusted.',
    why: [
      'Legal searches are specific: practice area, jurisdiction, urgency. Firms that spell this out clearly are easier for search engines and AI assistants to match to the right question.',
      'Partner profiles, practice pages and credible third-party mentions all feed how AI describes your firm.',
    ],
    focus: [
      { title: 'Practice area depth', body: 'Pages that answer the real questions clients ask in each area, without giving legal advice.' },
      { title: 'People and authority', body: 'Partner and lawyer profiles that show expertise, publications and recognition.' },
      { title: 'Jurisdiction and location', body: 'Clear signals on where you practise, so you show up for the right searches.' },
    ],
  },
  {
    slug: 'finance',
    name: 'Finance',
    headline: 'Trusted in search. Named in AI answers.',
    intro: 'Accountants, advisers and lenders compete on trust. We help finance businesses show up for the questions clients ask and be described accurately when they do.',
    why: [
      'Money questions are treated carefully by search engines and AI assistants. Clear credentials, licensing details and plain explanations make a real difference to visibility.',
      'We keep content factual and general, and leave the advice to you.',
    ],
    focus: [
      { title: 'Service clarity', body: 'Pages that explain who you help and how, in language clients use.' },
      { title: 'Credentials', body: 'Licences, memberships and people presented so machines and humans can verify them.' },
      { title: 'Seasonal demand', body: 'Content timed to tax time, end of financial year and other moments clients start searching.' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    headline: 'Own your suburbs in search and AI.',
    intro: 'Buyers, sellers and landlords search by suburb and by agent. We help agencies show up for both, and give AI assistants the local detail they need to recommend you.',
    why: [
      'Real estate visibility is hyper-local. Suburb pages, agent profiles and up-to-date listings all shape who appears.',
      'AI assistants answer questions like "who are the best agents in this area" using reviews, profiles and local coverage. We make sure yours tell the right story.',
    ],
    focus: [
      { title: 'Suburb pages', body: 'Useful local pages with real insight, not thin templates.' },
      { title: 'Agent profiles', body: 'Profiles that carry reviews, sales history and specialities.' },
      { title: 'Property management', body: 'Dedicated pages for landlords, where a lot of long-term value sits.' },
    ],
  },
  {
    slug: 'transport',
    name: 'Transport and logistics',
    headline: 'Get found by the buyers who move freight.',
    intro: 'Fleet managers, procurement teams and operators research suppliers online, and increasingly through AI. We help transport and logistics businesses show up where those decisions start.',
    why: [
      'B2B transport searches are specific: equipment, routes, compliance, capacity. Clear service pages and technical detail win.',
      'We know this industry well, from heavy vehicles to equipment hire, and speak its language.',
    ],
    focus: [
      { title: 'Service and fleet pages', body: 'Detailed pages on equipment, capability and coverage.' },
      { title: 'Compliance and safety', body: 'Content that shows how you meet industry standards.' },
      { title: 'Industry presence', body: 'Mentions in trade media and associations that AI assistants draw on.' },
    ],
  },
  {
    slug: 'education',
    name: 'Education',
    headline: 'Be found by families and students.',
    intro: 'Schools, early learning centres and training providers are chosen after a lot of research. We help you show up for the questions families and students ask.',
    why: [
      'Education decisions are considered and comparison-heavy. Clear information on programs, policies and locations helps search engines and AI assistants represent you fairly.',
      'Local profiles matter as much as the website for centres and campuses.',
    ],
    focus: [
      { title: 'Program pages', body: 'Clear pages for each program, course or room, written for the people choosing.' },
      { title: 'Campus and centre listings', body: 'Accurate local profiles for every location.' },
      { title: 'Parent and student questions', body: 'Honest answers to the questions that come up before enrolment.' },
    ],
  },
];

const industryPages: PageData[] = industries.map((i) => ({
  path: `/search-visibility/${i.slug}`,
  group: 'search',
  metaTitle: `${i.name} search visibility | SEO and AI search | AIEconomy`,
  description: `${i.intro.split('. ')[0]}. SEO and AI search visibility for ${i.name.toLowerCase()} businesses.`,
  eyebrow: `Search visibility for ${i.name.toLowerCase()}`,
  headline: i.headline,
  intro: i.intro,
  sections: [
    { kind: 'statement', eyebrow: 'Why it matters', title: `${i.name} search is different.`, body: i.why },
    { kind: 'list', eyebrow: 'What we focus on', title: 'Where the gains are.', items: i.focus },
    process,
  ],
  cta: talk,
}));

export const searchPages: PageData[] = [
  {
    path: '/search-visibility',
    group: 'search',
    metaTitle: 'Search visibility | SEO and AI search (GEO) | AIEconomy',
    description:
      'Get found in Google and in AI answers. AIEconomy helps businesses show up in ChatGPT, Gemini, Perplexity and Google AI Overviews, with SEO as the foundation.',
    eyebrow: 'Search visibility',
    headline: 'Get found. In Google and in AI answers.',
    intro:
      'Your customers ask ChatGPT, Gemini, Perplexity and Google before they ever click. We make sure your business shows up, is described correctly and gets recommended.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'Beyond SEO',
        title: 'Search changed. Most websites did not.',
        body: [
          'For years, search meant ten blue links. Now an AI assistant often gives one answer, names a few businesses and moves on. If you are not in that answer, you are not in the conversation.',
          'SEO still matters. It is the foundation AI engines build on. But being visible now also means being understood: clear facts about what you do, content that answers real questions, and credible mentions elsewhere on the web.',
        ],
      },
      process,
      {
        kind: 'list',
        eyebrow: 'What we work on',
        title: 'Everything that decides whether you are found.',
        items: [
          { title: 'SEO foundations', body: 'Technical health, site structure, speed and the content search engines need.', href: '/search-visibility/seo' },
          { title: 'Local search', body: 'Maps, profiles and reviews for businesses with locations.', href: '/search-visibility/local-seo' },
          { title: 'Ecommerce', body: 'Product and category visibility in search and AI shopping answers.', href: '/search-visibility/ecommerce' },
          { title: 'AI search (GEO and AEO)', body: 'How AI assistants describe and recommend you, and the sources they rely on.' },
          { title: 'Structured data', body: 'Schema and clear facts that help machines understand who you are.' },
          { title: 'Citations and mentions', body: 'The third-party sources AI engines trust, and how to earn a place in them.' },
        ],
      },
      {
        kind: 'list',
        id: 'industries',
        eyebrow: 'Industries',
        title: 'Built for how your customers search.',
        items: industries.map((i) => ({ title: i.name, body: i.headline, href: `/search-visibility/${i.slug}` })),
      },
      {
        kind: 'faq',
        title: 'Questions',
        items: [
          { q: 'What is GEO?', a: 'Generative engine optimisation. It is the work of making sure AI assistants like ChatGPT, Gemini and Perplexity understand your business and include it in their answers. AEO, answer engine optimisation, is a close cousin.' },
          { q: 'Do I still need SEO?', a: 'Yes. AI assistants lean heavily on the same signals search engines use. Good SEO is the foundation. GEO builds on it.' },
          { q: 'Can you guarantee we will be recommended?', a: 'No one honestly can. AI answers change. What we can do is find the gaps, fix them, and show you how your visibility moves over time.' },
          { q: 'Do you work outside Australia?', a: 'Yes. We work with businesses globally.' },
        ],
      },
    ],
    cta: talk,
  },
  {
    path: '/search-visibility/seo',
    group: 'search',
    metaTitle: 'SEO services | Technical SEO, content and links | AIEconomy',
    description:
      'SEO that builds lasting visibility: audits, keyword research, technical optimisation, content and link building, set up for AI search too.',
    eyebrow: 'SEO',
    headline: 'SEO that still works when the answer is AI.',
    intro:
      'Search engine optimisation is the foundation of every kind of visibility. We have done it for clients for over a decade, and we now do it with AI search in mind.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'Why SEO',
        title: 'The traffic you do not pay for.',
        body: [
          'Paid ads stop when the budget stops. Organic visibility compounds. A well-built, well-written site keeps bringing in customers long after the work is done.',
          'It is also what AI engines read. The clearer and stronger your site is, the more likely you are to be cited.',
        ],
      },
      {
        kind: 'list',
        eyebrow: 'Our SEO services',
        title: 'What is included.',
        items: [
          { title: 'Website audit', body: 'A full look at technical health, content and competitors.' },
          { title: 'Keyword research and mapping', body: 'The searches that matter, mapped to the pages that should win them.' },
          { title: 'Technical optimisation', body: 'Speed, indexation, structure, mobile and schema.' },
          { title: 'Content strategy and copywriting', body: 'Pages and articles that answer real questions well.' },
          { title: 'Link building, outreach and PR', body: 'Credible mentions from sites that matter in your industry.' },
          { title: 'Local, ecommerce and enterprise SEO', body: 'Approaches shaped to how your business sells.' },
        ],
      },
      process,
    ],
    cta: talk,
  },
  {
    path: '/search-visibility/local-seo',
    group: 'search',
    metaTitle: 'Local SEO | Google Maps, profiles and reviews | AIEconomy',
    description: 'Local SEO for businesses with locations: Google Business Profile, maps, reviews and AI answers for "near me" searches.',
    eyebrow: 'Local search',
    headline: 'Be the obvious choice nearby.',
    intro: '"Near me" searches lead to calls, visits and bookings. We help businesses with locations show up on maps, in local results and in AI recommendations.',
    sections: [
      {
        kind: 'list',
        eyebrow: 'What we do',
        title: 'Local, done properly.',
        items: [
          { title: 'Google Business Profile', body: 'Categories, services, photos and posts that are complete and current.' },
          { title: 'Consistent listings', body: 'Your name, address and phone the same everywhere that matters.' },
          { title: 'Location pages', body: 'A useful page for every location, not a copy-paste template.' },
          { title: 'Reviews', body: 'A simple process to earn more reviews and respond well.' },
        ],
      },
      process,
    ],
    cta: talk,
  },
  {
    path: '/search-visibility/ecommerce',
    group: 'search',
    metaTitle: 'Ecommerce SEO and AI shopping visibility | AIEconomy',
    description: 'Ecommerce SEO for online stores: product and category pages, technical health and visibility in AI shopping answers.',
    eyebrow: 'Ecommerce',
    headline: 'Get your products into the answer.',
    intro: 'Shoppers ask AI what to buy and Google where to buy it. We help online stores show up in both, with product data and pages built to be understood.',
    sections: [
      {
        kind: 'list',
        eyebrow: 'What we focus on',
        title: 'Where online stores win.',
        items: [
          { title: 'Category pages', body: 'Strong, useful category pages that rank for the searches that sell.' },
          { title: 'Product data', body: 'Clean titles, descriptions and structured data for search and shopping feeds.' },
          { title: 'Technical health', body: 'Speed, filters, duplicates and indexation, sorted.' },
          { title: 'Buying guides', body: 'Content that answers comparison questions AI assistants get asked every day.' },
        ],
      },
      process,
    ],
    cta: talk,
  },
  ...industryPages,
];
