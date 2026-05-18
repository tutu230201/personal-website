import type { CollectionEntry } from 'astro:content';
import zh from '../i18n/zh.json';
import en from '../i18n/en.json';

type TranslationMap = Record<string, string>;

const translations: Record<string, TranslationMap> = { zh, en };

export function getLangFromUrl(url: URL): string {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en') return 'en';
  return 'zh';
}

export function useTranslations(lang: string) {
  const dict = translations[lang] ?? zh;
  return function t(key: string): string {
    return dict[key] ?? key;
  };
}

export function localizePath(path: string, lang: string): string {
  if (lang === 'zh') return path;
  return `/${lang}${path === '/' ? '' : path}`;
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
