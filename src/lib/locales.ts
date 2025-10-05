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

export const localizedContent = <T>(
  content: Record<Locale, T>,
  locale: Locale = getDefaultLocale()
): T => {
  return content[locale] || content[Locale.English];
};
