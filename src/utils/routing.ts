export const LANGUAGES = ['zh', 'en'] as const;
export type Lang = (typeof LANGUAGES)[number];

export function getLangStaticPaths() {
  return LANGUAGES.map((lang) => ({
    params: { lang },
  }));
}
