import { useLocale } from '../lib/locale-context';
import { Locale, LocaleLabels } from '../lib/locales';

export default function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Language:</span>
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        {Object.values(Locale).map((loc) => (
          <option key={loc} value={loc}>
            {LocaleLabels[loc]}
          </option>
        ))}
      </select>
    </div>
  );
}
