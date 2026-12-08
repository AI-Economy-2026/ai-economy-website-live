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

type Service = {
  slug: string;
  name: string;
  metaTitle: string;
  description: string;
  headline: string;
  intro: string;
  statement: { title: string; body: string[] };
  list: { eyebrow: string; title: string; items: { title: string; body: string; href?: string }[] };
};

const services: Service[] = [
  {
    slug: 'ai-search-audit',
    name: 'AI search audit',
    metaTitle: 'AI search audit | What ChatGPT and Google AI say about you | AIEconomy',
    description: 'An AI search visibility audit: what ChatGPT, Gemini, Claude, Perplexity and Google AI say about your business, who they recommend instead, and what to fix.',
    headline: 'Find out what AI says about you.',
    intro: 'We ask the questions your customers ask, across ChatGPT, Gemini, Claude, Perplexity and Google AI, and show you exactly where you appear, where you do not, and who gets named instead.',
    statement: {
      title: 'Accuracy comes first.',
      body: [
        'AI answers vary from one ask to the next. So we ask every question more than once, on every engine, and report what holds up, not a lucky one-off.',
        'You get your AI search visibility alongside your Google rankings, because the two are connected. Then a clear list of what to do next.',
      ],
    },
    list: {
      eyebrow: 'What the audit covers',
      title: 'The full picture.',
      items: [
        { title: 'AI search visibility', body: 'How often AI names you for the questions that matter.' },
        { title: 'Competitors', body: 'Who is recommended in your place.', href: '/search-visibility/competitor-visibility' },
        { title: 'Sentiment and accuracy', body: 'Whether AI describes you correctly and fairly.' },
        { title: 'Sources', body: 'The sites AI relies on when it answers.', href: '/search-visibility/citations' },
        { title: 'Site readiness', body: 'Whether your website is set up for AI.', href: '/search-visibility/site-readiness' },
        { title: 'SEO', body: 'Rankings, keywords and backlinks alongside AI.', href: '/search-visibility/seo' },
      ],
    },
  },
  {
    slug: 'site-readiness',
    name: 'Site readiness',
    metaTitle: 'AI site readiness | Is your website ready for AI search? | AIEconomy',
    description: 'Check whether AI crawlers can reach, read and trust your website: crawler access, structure, schema, speed and content clarity.',
    headline: 'Is your website ready for AI?',
    intro: 'Plenty of good businesses are invisible to AI for a simple reason: their website blocks AI crawlers, hides its key facts or is hard for machines to read. We find it and fix it.',
    statement: {
      title: 'If AI cannot read it, AI cannot recommend it.',
      body: [
        'AI engines read websites differently from people. Content loaded by scripts, missing structured data or a robots file that turns crawlers away can all mean you are left out.',
        'Site readiness is usually the quickest win in search visibility. It is often a handful of technical fixes.',
      ],
    },
    list: {
      eyebrow: 'What we check',
      title: 'Readiness, line by line.',
      items: [
        { title: 'Crawler access', body: 'Whether AI crawlers are allowed in, and can get to the right pages.' },
        { title: 'Structured data', body: 'Schema that states who you are, what you do and where.' },
        { title: 'Readable content', body: 'Key facts in the page itself, not hidden behind scripts or images.' },
        { title: 'Speed and technical health', body: 'The basics search engines and AI both expect.' },
        { title: 'Entity clarity', body: 'Consistent names, details and descriptions across your site and profiles.' },
      ],
    },
  },
  {
    slug: 'prompt-demand',
    name: 'Prompt demand',
    metaTitle: 'Prompt demand | The AI questions worth being found for | AIEconomy',
    description: 'Prompt demand shows the size of the AI search opportunity in your market: which questions matter, which are worth focusing on and which name you.',
    headline: 'Know which questions are worth winning.',
    intro: 'Keywords told you what people typed. Prompts tell you what they ask. We map the questions in your market, size the opportunity and show you where to focus.',
    statement: {
      title: 'Not every prompt is worth chasing.',
      body: [
        'We start with the landscape of relevant questions in your market, built from real search data, your site and your competitors. Then we narrow it down to the ones worth your effort.',
        'Each prompt gets a difficulty rating, like keyword difficulty in SEO, so you can see what is realistic now and what is a longer play.',
      ],
    },
    list: {
      eyebrow: 'What you get',
      title: 'Focus, not a long list.',
      items: [
        { title: 'The opportunity', body: 'How big the relevant prompt landscape is for your business.' },
        { title: 'Focus prompts', body: 'The questions with the best mix of demand and achievability.' },
        { title: 'Prompt difficulty', body: 'How hard each one is to win.' },
        { title: 'Where you stand', body: 'Which prompts already name you, and which name competitors.' },
      ],
    },
  },
  {
    slug: 'prompt-tracking',
    name: 'Prompt tracking',
    metaTitle: 'Prompt tracking | Monitor your AI search visibility | AIEconomy',
    description: 'Ongoing prompt tracking across ChatGPT, Gemini, Claude, Perplexity and Google AI, with monthly reporting on what moved and why.',
    headline: 'Watch how AI talks about you.',
    intro: 'AI answers change constantly. Prompt tracking monitors the questions that matter to you, month after month, so you can see the effect of the work and spot problems early.',
    statement: {
      title: 'A one-off audit is a snapshot. Tracking is the story.',
      body: [
        'We track your chosen prompts across the main AI engines alongside your Google rankings. You see your visibility, your competitors and the sources AI is using, over time.',
        'Every report comes with what changed, why it probably changed and what to do next.',
      ],
    },
    list: {
      eyebrow: 'What we track',
      title: 'The signals that matter.',
      items: [
        { title: 'AI search visibility', body: 'How often you are named, engine by engine.' },
        { title: 'Share of voice', body: 'Your share of mentions against competitors.' },
        { title: 'Sentiment', body: 'How you are described, and whether it is shifting.' },
        { title: 'Sources', body: 'New and lost citations that influence the answers.' },
        { title: 'SEO', body: 'Rankings tracked alongside, because they move together.' },
      ],
    },
  },
  {
    slug: 'competitor-visibility',
    name: 'Competitor visibility',
    metaTitle: 'Competitor visibility in AI search | AIEconomy',
    description: 'See which competitors AI recommends in your market, how often, and the sources and content that put them there.',
    headline: 'Find out why AI picked your competitor.',
    intro: 'When AI recommends someone else, there is usually a reason: better sources, clearer content, stronger reviews. We show you who is winning your questions, and why.',
    statement: {
      title: 'Your real competitors may surprise you.',
      body: [
        'The businesses AI names are not always the ones you compete with on Google. Sometimes it is a directory, a marketplace or a business you have never heard of.',
        'We map the field for your questions and break down what the leaders are doing that you are not.',
      ],
    },
    list: {
      eyebrow: 'What you see',
      title: 'Competitive insight you can act on.',
      items: [
        { title: 'Who gets named', body: 'The businesses AI recommends for each question.' },
        { title: 'Share of voice', body: 'How often each competitor appears against you.' },
        { title: 'Their sources', body: 'The sites and listings that put them in the answer.', href: '/search-visibility/citations' },
        { title: 'The gap', body: 'The specific things to do to close it.' },
      ],
    },
  },
  {
    slug: 'citations',
    name: 'Citations and digital PR',
    metaTitle: 'AI citations and digital PR | Get cited by AI | AIEconomy',
    description: 'Find the sources AI engines cite in your market and earn a place in them through digital PR, listings, reviews and content partnerships.',
    headline: 'Get seen where AI looks.',
    intro: 'AI engines lean on a set of trusted sources when they answer: publications, directories, review sites, forums and video. We find the ones that matter in your market and help you earn a place in them.',
    statement: {
      title: 'Mentions are the new links.',
      body: [
        'In SEO, links built authority. In AI search, credible mentions do much the same job. Being written about in the right places makes you far more likely to be named.',
        'We rank the sources AI is citing for your questions, then plan how to show up in them, honestly and without shortcuts.',
      ],
    },
    list: {
      eyebrow: 'How we help',
      title: 'From sources to strategy.',
      items: [
        { title: 'Source ranking', body: 'The sites AI cites most for your questions.' },
        { title: 'Digital PR', body: 'Stories and expert commentary in the publications that count.' },
        { title: 'Listings and directories', body: 'Accurate profiles on the platforms AI trusts.' },
        { title: 'Reviews', body: 'A steady flow of genuine reviews where they matter.' },
        { title: 'Video and community', body: 'YouTube and community content AI increasingly draws on.' },
      ],
    },
  },
  {
    slug: 'ai-content',
    name: 'Content for AI answers',
    metaTitle: 'Content for AI search | What to write and where | AIEconomy',
    description: 'Content built to be found and cited in AI answers: what to write, how to structure it and where to publish it.',
    headline: 'Write what AI wants to quote.',
    intro: 'AI engines quote content that answers a question clearly, from a source they trust. We plan and create content that does both, on your site and beyond it.',
    statement: {
      title: 'Clear beats clever.',
      body: [
        'The content that gets cited is specific, well structured and easy to lift into an answer. It states facts plainly and backs them up.',
        'We turn your focus prompts into a content plan, write it in your voice, and tell you where each piece should live.',
      ],
    },
    list: {
      eyebrow: 'What we create',
      title: 'Content with a job to do.',
      items: [
        { title: 'Answer pages', body: 'Pages built around the questions customers ask.' },
        { title: 'Service and product pages', body: 'Rewritten so machines and people understand them.' },
        { title: 'Guides and comparisons', body: 'The in-depth content AI likes to reference.' },
        { title: 'Off-site content', body: 'Articles and posts for the platforms AI cites.', href: '/search-visibility/citations' },
      ],
    },
  },
  {
    slug: 'reporting',
    name: 'Reporting',
    metaTitle: 'Search visibility reporting | AI answers and SEO in one report | AIEconomy',
    description: 'Plain-English search visibility reporting that brings AI answers and SEO together, with what changed and what to do next.',
    headline: 'Reporting you will actually read.',
    intro: 'No screenshots stitched together, no dashboards only an analyst can follow. One clear report on how you show up in AI answers and in Google, and what to do next.',
    statement: {
      title: 'AI and SEO, side by side.',
      body: [
        'Search visibility is one picture now. We bring AI answers, rankings and your own Search Console and Analytics data together, so you can see what is working.',
        'Each report is tailored to who is reading it: the numbers leadership needs, the detail your marketing or technical team needs.',
      ],
    },
    list: {
      eyebrow: 'In every report',
      title: 'What you get.',
      items: [
        { title: 'Headline visibility', body: 'Where you stand in AI answers and in Google.' },
        { title: 'What changed', body: 'Movement since last time, and the likely reasons.' },
        { title: 'Competitors', body: 'How the field is shifting around you.' },
        { title: 'Next actions', body: 'A short, prioritised list of what to do.' },
      ],
    },
  },
  {
    slug: 'ai-shopping',
    name: 'AI shopping visibility',
    metaTitle: 'AI shopping visibility | ChatGPT Shopping, Google AI Mode, Perplexity | AIEconomy',
    description: 'Get your products recommended in ChatGPT Shopping, Google AI Mode and Perplexity: product feeds, structured data, crawler access and reviews.',
    headline: 'Get your products into AI shopping answers.',
    intro: 'Shoppers now ask AI what to buy and get product cards back, with prices, reviews and stores. We make sure your products are in the running in ChatGPT, Google AI Mode and Perplexity.',
    statement: {
      title: 'Your product data is your shop window.',
      body: [
        'AI shopping answers draw on product feeds, your product pages and what others say about you. If your feed is missing, out of date or does not match your site, your products can simply drop out.',
        'Each platform works a little differently. ChatGPT, Google AI Mode and Perplexity all lean on structured product data, so getting the feed and the site right does double duty.',
      ],
    },
    list: {
      eyebrow: 'What we do',
      title: 'From feed to recommendation.',
      items: [
        { title: 'Product feeds', body: 'Clean, complete feeds for each AI platform and Google Merchant Center.' },
        { title: 'Product pages and schema', body: 'Pages that match the feed, with the structured data AI expects.' },
        { title: 'Crawler access', body: 'Shopping and search crawlers allowed in, so your catalogue can be read.', href: '/search-visibility/site-readiness' },
        { title: 'Reviews and comparisons', body: 'The third-party proof AI uses to choose between products.', href: '/search-visibility/citations' },
        { title: 'Shopping tracking', body: 'Which of your products appear, for which questions, and against whom.', href: '/search-visibility/prompt-tracking' },
      ],
    },
  },
];

const servicePages: PageData[] = services.map((s) => ({
  path: `/search-visibility/${s.slug}`,
  group: 'search',
  metaTitle: s.metaTitle,
  description: s.description,
  eyebrow: s.name,
  headline: s.headline,
  intro: s.intro,
  sections: [
    { kind: 'statement', eyebrow: 'Why it matters', title: s.statement.title, body: s.statement.body },
    { kind: 'list', ...s.list },
    process,
  ],
  cta: talk,
}));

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
      {
        kind: 'list',
        eyebrow: 'Why it matters now',
        title: 'The shift is already here.',
        intro: 'Independent research on how search is changing.',
        items: [
          {
            title: 'AI answers are becoming the default',
            body: 'Google AI Overviews went from appearing on 15% of searches to 43% in a year, and searches are getting longer and more conversational.',
            meta: 'Similarweb, via TechCrunch, Jul 2026',
            href: 'https://techcrunch.com/2026/07/27/googles-ai-search-is-rapidly-becoming-the-default-new-data-shows/',
            external: true,
          },
          {
            title: 'AI is sending real visitors',
            body: 'Referral traffic from ChatGPT grew 206% from January 2025 to January 2026, but most of it goes to a small set of sites.',
            meta: 'Search Engine Land, 2026',
            href: 'https://searchengineland.com/chatgpt-traffic-google-study-473811',
            external: true,
          },
          {
            title: 'It is not just ChatGPT',
            body: 'ChatGPT still sends most AI referral traffic, but its share is falling as Gemini, Perplexity, Copilot and Claude grow.',
            meta: 'SE Ranking, 2026',
            href: 'https://seranking.com/blog/ai-traffic-research-study/',
            external: true,
          },
        ],
      },
      process,
      {
        kind: 'list',
        eyebrow: 'What we do',
        title: 'Everything that decides whether you are found.',
        items: [
          { title: 'AI search audit', body: 'What AI says about you today, and who it recommends instead.', href: '/search-visibility/ai-search-audit' },
          { title: 'Site readiness', body: 'Can AI crawlers reach, read and trust your website?', href: '/search-visibility/site-readiness' },
          { title: 'Prompt demand', body: 'The questions worth being found for in your market.', href: '/search-visibility/prompt-demand' },
          { title: 'Prompt tracking', body: 'Ongoing monitoring of how AI answers change over time.', href: '/search-visibility/prompt-tracking' },
          { title: 'Competitor visibility', body: 'Who AI names in your space, and why.', href: '/search-visibility/competitor-visibility' },
          { title: 'Citations and digital PR', body: 'The sources AI relies on, and how to earn a place in them.', href: '/search-visibility/citations' },
          { title: 'Content for AI answers', body: 'What to write, and where to publish it.', href: '/search-visibility/ai-content' },
          { title: 'Reporting', body: 'Plain-English reporting across AI answers and SEO.', href: '/search-visibility/reporting' },
          { title: 'SEO', body: 'The foundation AI search is built on.', href: '/search-visibility/seo' },
          { title: 'Local search', body: 'Maps, profiles and reviews for businesses with locations.', href: '/search-visibility/local-seo' },
          { title: 'AI shopping', body: 'Your products in ChatGPT Shopping, Google AI Mode and Perplexity.', href: '/search-visibility/ai-shopping' },
          { title: 'AI ads', body: 'ChatGPT ads and AI advertising, joined up with organic.', href: '/search-visibility/ai-ads' },
          { title: 'Ecommerce', body: 'Product visibility in search and AI shopping answers.', href: '/search-visibility/ecommerce' },
        ],
      },
      {
        kind: 'steps',
        eyebrow: 'Why AIEconomy',
        title: 'Not another dashboard.',
        intro: 'Most AI visibility tools show you a chart and leave the work to you. We do the work.',
        items: [
          { title: 'Done for you', body: 'We find the gaps and fix them: technical, content, citations and PR. You do not need to hire a GEO specialist.' },
          { title: 'Accuracy first', body: 'Every question is asked more than once on every engine, so the results reflect what customers really see.' },
          { title: 'AI and SEO together', body: 'One view of AI answers and Google, because SEO is still the backbone of AI search.' },
          { title: 'Plain English', body: 'Reports that tell you what changed and what to do next, written for people who run businesses.' },
          { title: 'Agency roots', body: 'More than a decade of SEO, content and digital PR behind every recommendation.' },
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
  ...servicePages,
  {
    path: '/search-visibility/ai-ads',
    group: 'search',
    metaTitle: 'ChatGPT ads and AI advertising management | AIEconomy',
    description: 'ChatGPT ads and AI advertising, planned and managed by a team with over a decade in paid media: strategy, creative, tracking and optimisation, joined up with AI search visibility.',
    eyebrow: 'AI ads',
    headline: 'Advertise where people now ask.',
    intro: 'ChatGPT now carries ads, and other AI platforms will follow. We have run paid search and social for clients for over a decade. Now we plan, set up and manage AI ad campaigns, joined up with your organic AI visibility.',
    sections: [
      {
        kind: 'statement',
        eyebrow: 'Why now',
        title: 'Early movers learn the channel first.',
        body: [
          'AI ads are new and the rules are still settling. The businesses that start now build the know-how, the data and the creative that work, before the space gets crowded.',
          'Ads sit alongside answers, so the message has to fit the conversation. That is a different skill from search or social, and it is one we are building with our clients.',
        ],
      },
      {
        kind: 'list',
        eyebrow: 'What is included',
        title: 'Campaigns, end to end.',
        items: [
          { title: 'Campaign strategy', body: 'Which conversations to appear in, for which audiences, and what to say.' },
          { title: 'Account setup and tracking', body: 'Ads Manager, conversion tracking and analytics connected properly from day one.' },
          { title: 'Ad creative and landing pages', body: 'Copy written for a conversational setting, and pages that convert the click.' },
          { title: 'Budget and bidding', body: 'Spend managed against the results that matter to you.' },
          { title: 'Ongoing optimisation', body: 'Regular testing and tuning as the platform evolves.' },
          { title: 'Reporting', body: 'Plain-English reporting alongside your search, social and AI visibility.', href: '/search-visibility/reporting' },
        ],
      },
      {
        kind: 'steps',
        eyebrow: 'Why AIEconomy',
        title: 'Paid and organic in one plan.',
        intro: 'Ads do not buy your way into the organic answer. The best results come from doing both.',
        items: [
          { title: 'A decade of paid media', body: 'Google, Meta, LinkedIn, TikTok, YouTube and Baidu campaigns run through Balmer Agency.', href: '/balmer/digital-advertising' },
          { title: 'AI search specialists', body: 'We already track how AI answers your customers, so we know which conversations matter.', href: '/search-visibility/prompt-tracking' },
          { title: 'One team, one view', body: 'Ads, organic AI visibility and SEO planned and reported together.' },
          { title: 'Plain English', body: 'No jargon, no vanity metrics. What it cost, what it returned, what we do next.' },
        ],
      },
      {
        kind: 'list',
        eyebrow: 'Good fit',
        title: 'Who it is for.',
        items: [
          { title: 'Businesses already running Google or Meta ads', body: 'Add AI as a channel, with the same tracking and reporting.' },
          { title: 'Considered purchases', body: 'Services and products people research and compare before buying.' },
          { title: 'Brands investing in AI visibility', body: 'Back up the organic work with paid presence while it builds.' },
        ],
      },
      {
        kind: 'faq',
        title: 'Questions',
        items: [
          { q: 'What are ChatGPT ads?', a: 'Paid placements shown inside ChatGPT conversations, managed through OpenAI’s Ads Manager. They appear alongside answers, not inside them.' },
          { q: 'Will ads get us into ChatGPT’s answers?', a: 'No. Ads and organic answers are separate. To appear in the answers themselves you need search visibility work, which we also do.' },
          { q: 'Is ad spend included?', a: 'No. Ad spend is paid to the platform directly. Our fee covers strategy, setup and management.' },
          { q: 'Can I run ChatGPT ads in my country?', a: 'Availability is rolling out by market and category. Join the waitlist and we will tell you when it makes sense for you.' },
          { q: 'Do they work with our Google and Meta ads?', a: 'Yes. We plan them together, so budgets and messages support each other.' },
        ],
      },
    ],
    cta: {
      title: 'Get in early.',
      body: 'Join the waitlist and we will let you know when AI ads are a fit for your business. Or tell us what you are planning now.',
      label: 'Join the waitlist',
      href: '/contact?enquiry=ai-ads-waitlist',
      secondary: { label: 'Enquire', href: '/contact?enquiry=ai-ads' },
    },
  },

  ...industryPages,
];
