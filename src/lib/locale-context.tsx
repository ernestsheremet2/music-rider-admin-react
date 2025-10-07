import React, { createContext, useContext, useEffect, useState } from 'react';
import { Locale, type LocaleContextType } from '../types';
import { getLocaleFromStorage, saveLocaleToStorage } from './locale-hook';

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(getLocaleFromStorage());

  useEffect(() => {
    // Save locale preference to localStorage
    saveLocaleToStorage(locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = (): LocaleContextType => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
