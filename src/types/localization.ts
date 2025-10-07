export enum Locale {
  English = 'en',
  Russian = 'ru'
}

export type LocalizedString = Record<Locale, string>;

export const LocaleLabels: LocalizedString = {
  [Locale.English]: 'English',
  [Locale.Russian]: 'Русский',
};

export interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export type LocalizedContent = {
  [key in Locale]?: string;
} | string;
