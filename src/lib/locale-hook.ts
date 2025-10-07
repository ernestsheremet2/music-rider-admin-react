import { Locale } from '../types';
import { getDefaultLocale } from './locales';

export const getLocaleFromStorage = (): Locale => {
  const savedLocale = localStorage.getItem('preferred-locale') as Locale;
  if (savedLocale && Object.values(Locale).includes(savedLocale)) {
    return savedLocale;
  }
  return getDefaultLocale();
};

export const saveLocaleToStorage = (locale: Locale): void => {
  localStorage.setItem('preferred-locale', locale);
};
