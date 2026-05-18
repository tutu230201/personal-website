import type { CollectionEntry } from 'astro:content';
import zh from '../i18n/zh.json';
import en from '../i18n/en.json';

type TranslationMap = Record<string, string>;

const translations: Record<string, TranslationMap> = { zh, en };

export const LANGUAGES = ['zh', 'en'] as const;
export type Lang = (typeof LANGUAGES)[number];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  return lang === 'en' ? 'en' : 'zh';
}

export function useTranslations(lang: string) {
  const dict = translations[lang] ?? zh;
  return function t(key: string): string {
    return dict[key] ?? key;
  };
}

// Always returns /zh/... or /en/...
export function localizePath(path: string, lang: string): string {
  const p = path === '/' ? '' : path;
  return `/${lang}${p}`;
}

export function getLangStaticPaths() {
  return LANGUAGES.map((lang) => ({ params: { lang } }));
}

export function filterByLang<T extends { data: { lang?: string } }>(
  entries: T[],
  lang: string
): T[] {
  return entries.filter((entry) => !entry.data.lang || entry.data.lang === lang);
}

export function sortByDate<T extends { data: { date?: Date } }>(
  entries: T[]
): T[] {
  return [...entries].sort((a, b) => {
    const dateA = a.data.date?.getTime() ?? 0;
    const dateB = b.data.date?.getTime() ?? 0;
    return dateB - dateA;
  });
}
