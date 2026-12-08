import Link from 'next/link';
import { footerColumns } from '@/content/navigation';
import { siteConfig } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="bg-[#F5F5F7] text-[12px] text-black/60">
      <div className="mx-auto max-w-[1100px] px-6 pb-10 pt-14">
        <div className="grid grid-cols-2 gap-10 border-b border-black/10 pb-10 md:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-semibold text-black/85">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      target={l.external ? '_blank' : undefined}
                      rel={l.external ? 'noopener noreferrer' : undefined}
                      className="transition hover:text-black hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <p>
            {siteConfig.copyright} Balmer Agency is part of AIEconomy. Level 4, 459 Church St, Richmond VIC 3121.
          </p>
          <ul className="flex gap-5">
            {siteConfig.socialLinks.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-black">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
