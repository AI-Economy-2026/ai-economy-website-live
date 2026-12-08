import { searchPages } from './search';
import { strategyPages } from './strategy';
import { balmerPages } from './balmer';
import { resourcePages } from './resources';
import type { PageData } from './types';

export const allPages: PageData[] = [...searchPages, ...strategyPages, ...balmerPages, ...resourcePages];

export function getPage(path: string): PageData | undefined {
  return allPages.find((p) => p.path === path);
}

export function paramsFor(prefix: string) {
  return allPages
    .filter((p) => p.path === prefix || p.path.startsWith(prefix + '/'))
    .map((p) => ({ slug: p.path === prefix ? [] : p.path.slice(prefix.length + 1).split('/') }));
}
