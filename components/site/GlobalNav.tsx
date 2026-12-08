'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { globalNav, type NavMenu } from '@/content/navigation';

function isMenu(item: (typeof globalNav)[number]): item is NavMenu {
  return 'columns' in item;
}

export function GlobalNav({ offsetTop = false }: { offsetTop?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const show = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  const activeMenu = globalNav.find((i) => isMenu(i) && i.label === open) as NavMenu | undefined;

  return (
    <header
      className={`fixed inset-x-0 z-50 ${offsetTop ? 'top-8' : 'top-0'}`}
      onMouseLeave={hide}
    >
      <div className="border-b border-black/[0.06] bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-12 max-w-[1100px] items-center justify-between px-6">
          <Link href="/" className="text-[15px] font-semibold tracking-[-0.02em] text-black" aria-label="AIEconomy home">
            AIEconomy
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {globalNav.map((item) =>
              isMenu(item) ? (
                <li key={item.label} onMouseEnter={() => show(item.label)}>
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className="flex items-center gap-1 text-[13px] text-black/75 transition hover:text-black"
                  >
                    {item.label}
                    <ChevronDown className={`h-3 w-3 transition ${open === item.label ? 'rotate-180' : ''}`} />
                  </button>
                </li>
              ) : (
                <li key={item.label} onMouseEnter={hide}>
                  <Link href={item.href} className="text-[13px] text-black/75 transition hover:text-black">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full bg-black px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-black/80 md:inline-flex"
            >
              Contact
            </Link>
            <button
              type="button"
              className="md:hidden"
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {activeMenu && (
          <div className="hidden border-t border-black/[0.04] md:block" onMouseEnter={() => show(activeMenu.label)}>
            <div className="mx-auto flex max-w-[1100px] gap-16 px-6 pb-12 pt-10">
              {activeMenu.columns.map((col, i) => (
                <div key={col.title} className="min-w-[180px]">
                  <p className="mb-4 text-xs text-black/45">{col.title}</p>
                  <ul className="space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          target={l.external ? '_blank' : undefined}
                          rel={l.external ? 'noopener noreferrer' : undefined}
                          onClick={() => setOpen(null)}
                          className={`block tracking-[-0.01em] text-black/85 transition hover:text-black ${
                            i === 0 ? 'text-2xl font-semibold' : 'text-[15px] font-medium'
                          }`}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeMenu && (
        <div className="hidden h-screen bg-white/40 backdrop-blur-sm md:block" onMouseEnter={hide} aria-hidden />
      )}

      {mobile && (
        <div className="h-[calc(100vh-3rem)] overflow-y-auto bg-white px-6 pb-16 pt-6 md:hidden">
          {globalNav.map((item) =>
            isMenu(item) ? (
              <div key={item.label} className="mb-8">
                <p className="mb-3 text-xs text-black/45">{item.label}</p>
                {item.columns.map((col) => (
                  <div key={col.title} className="mb-4">
                    {col.href ? (
                      <Link href={col.href} onClick={() => setMobile(false)} className="block text-2xl font-semibold">
                        {col.title}
                      </Link>
                    ) : null}
                    {!col.href &&
                      col.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setMobile(false)}
                          className="block py-1 text-2xl font-semibold"
                        >
                          {l.label}
                        </Link>
                      ))}
                  </div>
                ))}
              </div>
            ) : (
              <Link key={item.label} href={item.href} onClick={() => setMobile(false)} className="mb-4 block text-2xl font-semibold">
                {item.label}
              </Link>
            ),
          )}
          <Link href="/contact" onClick={() => setMobile(false)} className="mt-4 inline-flex rounded-full bg-black px-5 py-2 text-white">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
