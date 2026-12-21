'use client';

import { useEffect, useState } from 'react';

type Item = {
  id: string;
  title: string;
  body: string;
  prompt?: string;
};

type Section = {
  id: string;
  label: string;
  title: string;
  intro: string;
  items: Item[];
};

const ACCESS = [
  {
    title: 'The Public Web',
    body: 'Anything a search engine can see: company registers, data broker profiles, old bios, reviews, social posts and news.',
  },
  {
    title: 'What You Type & Upload',
    body: 'Chats, files and screenshots you share. Some tools use this to train their models unless you switch it off.',
  },
  {
    title: 'Apps You Connect',
    body: 'Email, calendar, drive, Slack or your CRM, once you grant access. It reads what you can read.',
  },
  {
    title: 'Your Screen & Browser',
    body: 'Agents that watch your screen or drive your browser see every open window, tab and notification.',
  },
  {
    title: 'Memory',
    body: 'Many assistants now remember details across chats. Useful, but worth checking what is stored.',
  },
  {
    title: 'Your Website',
    body: 'AI crawlers read your public pages. That is how AI answers find and quote your business.',
  },
];

const SECTIONS: Section[] = [
  {
    id: 'personal',
    label: 'Personal',
    title: 'Your Personal Setup',
    intro: 'Around 30 minutes. Use Claude or ChatGPT with web search switched on.',
    items: [
      {
        id: 'p-search',
        title: 'Search Your Own Name',
        body: 'See which people-search sites and data brokers show your details.',
        prompt: `This is my own personal data and I want to see where it appears.

My full name: [your name]
Where I live: [suburb or town, country]
Past names or addresses: [any, or none]

Search the web for people-search sites, data brokers, directories and business databases that show my details.

Give me a table with one row per site:
- the site
- the exact page that shows me
- what it shows (address, phone, email, age, relatives, employer)
- the link to that site's removal or opt-out page

Only list a site if you opened a page that clearly shows me, not someone with the same name.
Then list any sites you could not open, so I can check them myself.`,
      },
      {
        id: 'p-remove',
        title: 'Request Removals',
        body: 'Stay in the same chat and get a removal request written for each site.',
        prompt: `Draft a removal request for every site in that table.

Match each one to the site's own process: the fields its form asks for, or an email if there is no form.
Use only the details that site already shows about me.
If the site or I am in the UK or EU, write it as a GDPR Article 17 erasure request. If I am in Australia, refer to the Privacy Act and ask for the information to be deleted.

Then give me a tracker table: site, removal link, date sent, how they confirm, date to follow up.`,
      },
      {
        id: 'p-training',
        title: 'Switch Off Model Training',
        body: 'ChatGPT: Settings, Data controls, "Improve the model for everyone". Claude: Settings, Privacy, the model improvement switch. LinkedIn: search your settings for "Data for Generative AI Improvement". Labels change, so search the settings if you cannot find them.',
      },
      {
        id: 'p-memory',
        title: 'Review What AI Remembers',
        body: 'Open the memory or personalisation settings in each assistant you use and delete anything you would not want kept.',
        prompt: `List everything you currently remember about me, grouped by topic. Flag anything that looks sensitive (health, money, family, addresses, passwords or account details) so I can decide whether to delete it.`,
      },
      {
        id: 'p-screen',
        title: 'Check Your Screen Before an Agent Sees It',
        body: 'Take a screenshot of a normal working day and run this before you let any AI agent watch your screen.',
        prompt: `Before I let an AI agent watch my screen, list everything visible in this screenshot that a stranger could use or learn from: names, faces, emails, numbers, file names, open apps, notifications, and anything about my work or plans. Rank them from most to least risky, one line each. Then tell me the 3 things I should close or hide first. Keep it under 150 words.`,
      },
      {
        id: 'p-connectors',
        title: 'Check Your Settings & Connectors',
        body: 'Connectors (also called MCP servers) let AI read and act in your apps: email, calendar, drive, CRM. Go through Settings in every AI tool you use. Remove connectors you no longer use. Fake plugins posing as well-known apps like Gmail have been found, so only add ones from the official publisher, and turn off "send" or "delete" permissions you do not need.',
        prompt: `I want to review the AI tools and connectors I have set up. For each tool I list below, tell me:
1. Where to find its settings for connectors or connected apps, data training and memory.
2. What each connector can do once connected: read only, or also send, edit or delete.
3. Which ones I should remove or restrict if I am not using them every week.

My tools and connectors: [list them, e.g. ChatGPT with Gmail and Google Drive, Claude with Slack and Notion]
Keep it to a checklist I can work through in 15 minutes.`,
      },
      {
        id: 'p-accounts',
        title: 'Lock Down Your Accounts',
        body: 'Turn on passkeys or two-step sign-in for your email first, as it resets everything else. Turn off keyboard sounds in public and never type a PIN on camera.',
      },
    ],
  },
  {
    id: 'business',
    label: 'Business',
    title: 'Your Business Setup',
    intro: 'Around 45 minutes. Best done by the owner or whoever manages your tools.',
    items: [
      {
        id: 'b-ai-view',
        title: 'See How AI Describes Your Business',
        body: 'Check what customers hear when they ask AI about you.',
        prompt: `Search the web and tell me what you can find about [business name], [website], based in [city, country].

1. Describe the business in 3 sentences as you would to a customer.
2. List the sources you used, with links.
3. List anything that is out of date, wrong or missing (address, services, people, prices).
4. If someone asked you for the best [service] in [city], would you mention us? Why or why not, and who would you mention instead?`,
      },
      {
        id: 'b-exposed',
        title: 'Find What Is Exposed About Your Team',
        body: 'Directors, staff and contact details often sit on registers and data broker sites.',
        prompt: `Search the web for public information about [business name] and its directors and staff: company registers, business databases, data brokers and contact-finder sites.

Give me a table: site, link, what it shows (names, direct phones, personal emails, home addresses), and its removal or update link.
Only include pages you opened. Separate personal details (which we may want removed) from business details (which we may want kept and corrected).`,
      },
      {
        id: 'b-connected',
        title: 'Audit Connected Apps',
        body: 'In Google Workspace or Microsoft 365, ChatGPT, Claude and Slack, list every app and AI tool with access to company data. Remove anything unused and anything tied to people who have left.',
      },
      {
        id: 'b-policy',
        title: 'Set a Simple AI Use Policy',
        body: 'Agree what staff can and cannot put into AI tools, and which tools are approved.',
        prompt: `Write a one-page AI use policy for a [size] [industry] business in [country].

Cover: approved tools, what must never be pasted in (client data, passwords, financials, personal details), training settings to switch off, connecting apps, letting agents see screens, and who to ask.
Plain English, no legal jargon, under 400 words.`,
      },
      {
        id: 'b-site',
        title: 'Review Your Website Security',
        body: 'Only run this on a site you own or have written permission to test.',
        prompt: `Do a defensive, read-only security review of our website, [your URL]. We own it.
Look only at what any visitor can see. Do not change, submit or attack anything.

Rank what you find by risk. For each one, tell me in plain English:
1. What the problem is.
2. What could happen if someone found it.
3. What to fix first.`,
      },
      {
        id: 'b-agents',
        title: 'Give Every AI Agent a Job, a Checker & an Off Switch',
        body: 'For each AI tool or agent you run, write one line: what it is allowed to do, who checks its work, how to switch it off and what it costs each month.',
      },
      {
        id: 'b-records',
        title: 'Treat Prompts as Records',
        body: 'Prompts and AI outputs can be requested in disputes, just like emails. Agree what client data may go in, and how chats are kept or deleted.',
      },
      {
        id: 'b-privacy',
        title: 'Update Your Privacy Policy (Australia)',
        body: 'From 10 December 2026, businesses covered by the Privacy Act must say in their privacy policy when software, including AI, makes or helps make decisions that significantly affect people. Get a lawyer to check your wording.',
        prompt: `List every tool my business uses that scores, sorts, ranks, recommends or decides anything about customers, staff or applicants, using personal information.

Our tools: [list them, e.g. CRM lead scoring, recruitment software, credit checks, chatbots]

For each, tell me: what decision it makes or informs, what personal information it uses, and whether a person reviews the result. Then draft a plain-English privacy policy section that covers these uses, for my lawyer to review.`,
      },
      {
        id: 'b-crawlers',
        title: 'Decide on AI Crawlers',
        body: 'Blocking AI crawlers keeps your content out of AI tools, but also keeps your business out of AI answers. If you want to be found and recommended by AI, let them in. Block them only if your content is the product you sell.',
      },
    ],
  },
  {
    id: 'phone',
    label: 'Phone',
    title: 'Your Phone',
    intro: 'Fifteen minutes. iPhone paths shown; Android has the same controls under Settings, Security & privacy.',
    items: [
      {
        id: 'ph-livelisten',
        title: 'Check Live Listen',
        body: 'Settings, Accessibility, Audio & Visual, Live Listen: turn Remote Control off if you do not use it. It is a hearing feature, not spyware, but a phone left nearby with it running can pass on what is said in the room.',
      },
      {
        id: 'ph-mic',
        title: 'Review Microphone & Camera Access',
        body: 'Settings, Privacy & Security, Microphone (then Camera). Switch off any app that does not need it. Turn on App Privacy Report to see which apps actually use them.',
      },
      {
        id: 'ph-tracking',
        title: 'Stop App Tracking & Trim Location',
        body: 'Privacy & Security, Tracking: turn off "Allow Apps to Request to Track". Then Location Services: set most apps to "While Using" or "Never".',
      },
      {
        id: 'ph-assistant',
        title: 'Turn Off Voice Assistants You Do Not Use',
        body: 'If you never say "Hey Siri" or "Hey Google", switch off listening for it, and stop the assistant working from the lock screen.',
      },
      {
        id: 'ph-devices',
        title: 'Check Which Devices Are Signed In',
        body: 'In your Apple Account or Google Account, review the list of signed-in devices and remove any you do not recognise or no longer own.',
      },
    ],
  },
  {
    id: 'basics',
    label: 'Basics',
    title: 'The Basics',
    intro: 'Ten minutes. The simple fixes that stop most attacks, AI or not.',
    items: [
      {
        id: 'x-updates',
        title: 'Turn On Auto-Updates',
        body: 'Old software is how attackers get in. If a device is too old to update, replace it.',
      },
      {
        id: 'x-commands',
        title: 'Never Paste Commands From a Website',
        body: 'If a site, email or chat tells you to paste something into Terminal or PowerShell to "fix" or "verify" something, close it. It is a classic trap, and AI agents can be tricked the same way.',
      },
      {
        id: 'x-router',
        title: 'Check Your Router',
        body: 'If it no longer gets updates, replace it. Change the default admin password and turn off remote access you do not use.',
      },
    ],
  },
];

const STORAGE_KEY = 'aie_setup_check_v1';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      className="text-[12px] font-semibold tracking-tight px-3 py-1.5 rounded-full border border-black/15 hover:bg-black hover:text-white transition-colors"
    >
      {copied ? 'Copied' : 'Copy Prompt'}
    </button>
  );
}

export function SetupChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setDone(JSON.parse(saved));
    } catch {
      /* storage unavailable */
    }
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }

  return (
    <main className="pt-32 pb-24">
      <section className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-black/50 mb-4">
          Free Resource
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          The AI Setup Check
        </h1>
        <p className="text-lg text-black/60 max-w-xl mx-auto">
          AI does not need to hack you. It just searches what is already out there.
          Work through this list to see what AI can find, take down what you do not want
          public and tighten your setup. Your ticks save in this browser.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-20">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-center mb-10">
          What AI Can Get Access To
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 rounded-2xl overflow-hidden">
          {ACCESS.map((a) => (
            <div key={a.title} className="bg-white p-6">
              <h3 className="font-bold tracking-tight mb-2">{a.title}</h3>
              <p className="text-sm text-black/60 leading-relaxed">{a.body}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-black/50 text-center mt-6 max-w-2xl mx-auto">
          What it cannot do on its own: sign in to your private accounts or read anything
          behind a login, unless you connect it or hand it the access.
        </p>
      </section>

      {SECTIONS.map((section) => {
        const count = section.items.filter((i) => done[i.id]).length;
        return (
          <section key={section.id} className="max-w-3xl mx-auto px-6 mt-24">
            <div className="flex items-end justify-between border-b border-black pb-4 mb-2">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
                  {section.label}
                </p>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  {section.title}
                </h2>
                <p className="text-sm text-black/50 mt-2">{section.intro}</p>
              </div>
              <div className="text-center shrink-0 ml-6">
                <div className="text-2xl font-extrabold">
                  {count}/{section.items.length}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-black/40">Done</div>
              </div>
            </div>

            <ul>
              {section.items.map((item) => (
                <li key={item.id} className="border-b border-black/10 py-5">
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={!!done[item.id]}
                      aria-label={`Mark "${item.title}" as done`}
                      onClick={() => toggle(item.id)}
                      className={`mt-1 h-5 w-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-colors ${
                        done[item.id] ? 'bg-black border-black text-white' : 'border-black/30'
                      }`}
                    >
                      {done[item.id] && (
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                          <path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>
                      )}
                    </button>
                    <div className="flex-1">
                      <h3
                        className={`font-bold tracking-tight ${done[item.id] ? 'line-through text-black/40' : ''}`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm text-black/60 mt-1 leading-relaxed">{item.body}</p>
                      {item.prompt && (
                        <div className="mt-3">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setOpen((p) => ({ ...p, [item.id]: !p[item.id] }))}
                              className="text-[12px] font-semibold tracking-tight px-3 py-1.5 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
                            >
                              {open[item.id] ? 'Hide Prompt' : 'Show Prompt'}
                            </button>
                            <CopyButton text={item.prompt} />
                          </div>
                          {open[item.id] && (
                            <pre className="mt-3 whitespace-pre-wrap text-[13px] leading-relaxed bg-neutral-50 border border-black/10 rounded-xl p-4 font-sans text-black/80">
                              {item.prompt}
                            </pre>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="max-w-3xl mx-auto px-6 mt-24">
        <div className="bg-black text-white rounded-3xl p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
            Repeat It Every Month
          </h2>
          <p className="text-white/60 max-w-lg mx-auto mb-8">
            Some sites put your details back. Rerun the name search monthly, and recheck
            your settings whenever you add a new AI tool or agent.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-black font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Talk To Us About Your AI Setup
          </a>
        </div>
      </section>
    </main>
  );
}
