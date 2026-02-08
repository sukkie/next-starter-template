'use client';

import { useLanguage, Locale } from '@/contexts/LanguageContext';

const languages = [
  { code: 'ko' as Locale, label: '한국어', flag: '🇰🇷' },
  { code: 'en' as Locale, label: 'English', flag: '🇺🇸' },
  { code: 'ja' as Locale, label: '日本語', flag: '🇯🇵' },
  { code: 'zh' as Locale, label: '简体中文', flag: '🇨🇳' },
];

export function LanguageSelector() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className="relative inline-block">
      <label htmlFor="language-select" className="sr-only">
        {t.landing?.language || 'Language'}
      </label>
      <select
        id="language-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-gray-700 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
}
