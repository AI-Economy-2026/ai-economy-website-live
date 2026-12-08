'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localNav, type LocalGroup } from '@/content/navigation';

export function LocalNav({ group }: { group: LocalGroup }) {
  const pathname = usePathname();
  const nav = localNav[group];
  return (
    <div className="sticky top-12 z-40 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[52px] max-w-[1100px] items-center justify-between gap-6 px-6">
        <Link href={nav.href} className="shrink-0 text-[19px] font-semibold tracking-[-0.02em] text-black">
          {nav.title}
        </Link>
        <ul className="no-scrollbar flex items-center gap-6 overflow-x-auto">
          {nav.links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`text-xs transition ${active ? 'text-black/40' : 'text-black/75 hover:text-black'}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
