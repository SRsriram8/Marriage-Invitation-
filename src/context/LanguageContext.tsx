import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type Lang, type TranslationBundle } from '../data/weddingData';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: TranslationBundle;
}

const STORAGE_KEY = 'wedding-lang';
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLang] = useState<Lang>(initialLang ?? 'en');

  useEffect(() => {
    if (initialLang) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ta' || saved === 'en') {
        setLang(saved);
      }
    } catch {
      // ignore storage access errors
    }
  }, [initialLang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage access errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang((prev) => (prev === 'en' ? 'ta' : 'en')),
      t: TRANSLATIONS[lang],
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;
  const fallbackLang: Lang =
    typeof document !== 'undefined' && document.documentElement.lang === 'ta' ? 'ta' : 'en';
  return {
    lang: fallbackLang,
    setLang: () => {},
    toggle: () => {},
    t: TRANSLATIONS[fallbackLang],
  };
}
