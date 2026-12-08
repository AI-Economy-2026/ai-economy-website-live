import { NextResponse, type NextRequest } from 'next/server';
import map from '@/content/generated/balmer-redirects.json';

const redirects = map.redirects as Record<string, string>;
const gone = new Set(map.gone as string[]);
const TARGET = 'https://aieconomy.ai';
const BALMER_HOST = /^(www\.)?balmeragency\.com\.au$/i;
// Old prospect pages and spam on the Balmer domain: tell search engines they are gone for good.
const GONE_PATTERN = /(^|\/|-)checkt(-|\/|$)|casino|poker|apostas|cassino|slot|-bet-|^\/\d+-bet/i;

export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').split(':')[0];
  if (!BALMER_HOST.test(host)) {
    const p = req.nextUrl.pathname;
    if (p.length > 1 && p.endsWith('/') && !/^\/(toolkit|assets|dashboard)(\/|$)/.test(p)) {
      const url = new URL(p.replace(/\/+$/, '') + req.nextUrl.search, req.url);
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  let path = req.nextUrl.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {}
  path = path.toLowerCase().replace(/\/+$/, '') || '/';

  if (gone.has(path) || GONE_PATTERN.test(path) || path.startsWith('/wp-')) {
    return new NextResponse('Gone', { status: 410, headers: { 'X-Robots-Tag': 'noindex' } });
  }

  const dest = redirects[path] ?? '/balmer';
  return NextResponse.redirect(TARGET + dest, 301);
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico).*)'],
};
