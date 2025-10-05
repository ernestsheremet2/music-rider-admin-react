// src/components/LanguageToggle.tsx
import { Globe2 } from 'lucide-react';
import { Locale } from '../lib/locales.ts';
import { useLocale } from '../lib/locale-context.tsx';

export const LanguageToggle = () => {
  const { locale, setLocale } = useLocale();

  const toggleLanguage = () => {
    const newLang = locale === Locale.English ? Locale.Russian : Locale.English;
    setLocale(newLang);
  };

  return (
    <div className="flex flex-col items-center p-4">
      <button
        onClick={toggleLanguage}
        className="group flex items-center space-x-2 px-4 py-2 rounded-full
                 bg-gradient-to-r from-blue-500 to-indigo-500
                 hover:from-blue-600 hover:to-indigo-600
                 transition-all duration-300 ease-in-out"
      >
        <Globe2 className="w-5 h-5 text-white group-hover:rotate-180 transition-transform duration-500" />
        <span className="text-white font-medium">
          {locale.toUpperCase()}
        </span>
      </button>

      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {locale === 'en' ? 'English' : 'Русский'}
      </div>
    </div>
  );
};
