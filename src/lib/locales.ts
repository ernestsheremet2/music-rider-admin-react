export enum Locale {
  English = 'en',
  Russian = 'ru',
}

export const LocaleLabels: Record<Locale, string> = {
  [Locale.English]: 'English',
  [Locale.Russian]: 'Русский',
};

export const getDefaultLocale = (): Locale => {
  const browserLocale = navigator.language.split('-')[0] as Locale;
  return browserLocale ?? Locale.English;
};

export type LocalizedContent = {
  [key in Locale]?: string;
} | string;

export const localizedContent = (content: LocalizedContent | null | undefined, locale: Locale): string => {
  if (!content) return '';

  if (typeof content === 'string') {
    return content;
  }

  // Try requested locale
  if (content[locale]) {
    return content[locale]!;
  }

  // Fallback to English
  if (content[Locale.English]) {
    return content[Locale.English]!;
  }

  // If no valid content found, return empty string
  return '';
};
