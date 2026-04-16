'use client';

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { dict, DEFAULT_LANG, type Lang, type Dict } from '@/lib/i18n/dictionary';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: Dict;
}

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = 'pastelito.lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === 'bg' || saved === 'en') setLangState(saved);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {}
  }, [lang, hydrated]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(() => setLangState((prev) => (prev === 'bg' ? 'en' : 'bg')), []);

  const value: LangContextValue = {
    lang,
    setLang,
    toggle,
    t: dict[lang],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Fallback for SSR / non-wrapped calls — default to BG
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      toggle: () => {},
      t: dict[DEFAULT_LANG],
    };
  }
  return ctx;
}
