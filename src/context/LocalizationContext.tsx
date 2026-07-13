import React, { createContext, useContext, useState } from 'react';
import enTranslations from '../locales/en.json';
import plTranslations from '../locales/pl.json';
import srTranslations from '../locales/sr.json';

type Translations = typeof enTranslations;
export type Locale = 'en' | 'pl' | 'sr';

const translations: Record<Locale, Translations> = {
  en: enTranslations,
  pl: plTranslations,
  sr: srTranslations,
};

interface LocalizationContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (keyPath: string) => string;
}

const LocalizationContext = createContext<LocalizationContextProps | undefined>(undefined);

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>('en');

  const t = (keyPath: string): string => {
    const keys = keyPath.split('.');
    let current: any = translations[locale];
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        // Fallback to English
        let englishFallback: any = translations['en'];
        for (const fKey of keys) {
          if (englishFallback && typeof englishFallback === 'object' && fKey in englishFallback) {
            englishFallback = englishFallback[fKey];
          } else {
            return keyPath;
          }
        }
        return englishFallback;
      }
    }
    
    return typeof current === 'string' ? current : keyPath;
  };

  return (
    <LocalizationContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
