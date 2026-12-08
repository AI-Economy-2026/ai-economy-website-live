import type { LocalGroup } from '@/content/navigation';

export type Item = { title: string; body?: string; href?: string; external?: boolean; meta?: string };

export type Section =
  | { kind: 'statement'; eyebrow?: string; title: string; body?: string[] }
  | { kind: 'list'; id?: string; eyebrow?: string; title: string; intro?: string; items: Item[] }
  | { kind: 'steps'; eyebrow?: string; title: string; intro?: string; items: Item[] }
  | { kind: 'faq'; title?: string; items: { q: string; a: string }[] }
  | { kind: 'quote'; text: string; by: string };

export type PageData = {
  path: string;
  group: LocalGroup;
  metaTitle: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  sections: Section[];
  cta?: { title: string; body?: string; label: string; href: string; secondary?: { label: string; href: string } };
};
