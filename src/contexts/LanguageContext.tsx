'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import koTranslations from '@/locales/ko.json';
import enTranslations from '@/locales/en.json';
import jaTranslations from '@/locales/ja.json';
import zhTranslations from '@/locales/zh.json';

export type Locale = 'ko' | 'en' | 'ja' | 'zh';

type Translations = typeof koTranslations;

const translations: Record<Locale, Translations> = {
  ko: koTranslations,
  en: enTranslations,
  ja: jaTranslations,
  zh: zhTranslations,
};

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('ko');

  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale | null;
    if (savedLocale && (savedLocale === 'ko' || savedLocale === 'en' || savedLocale === 'ja' || savedLocale === 'zh')) {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
  };

  const value: LanguageContextType = {
    locale,
    setLocale,
    t: translations[locale],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
