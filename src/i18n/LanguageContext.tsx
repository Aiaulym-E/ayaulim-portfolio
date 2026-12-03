import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import kz from '@/../locales/kz.json';
import ru from '@/../locales/ru.json';
import en from '@/../locales/en.json';
import zh from '@/../locales/zh.json';

export type Lang = 'kz' | 'ru' | 'en' | 'zh';

export const LANGS: { code: Lang; label: string; htmlLang: string }[] = [
  { code: 'kz', label: 'KZ', htmlLang: 'kk' },
  { code: 'ru', label: 'RU', htmlLang: 'ru' },
  { code: 'en', label: 'EN', htmlLang: 'en' },
  { code: 'zh', label: 'ZH', htmlLang: 'zh' },
];

export const DEFAULT_LANG: Lang = 'kz';

const DICTS: Record<Lang, unknown> = { kz, ru, en, zh };
const STORAGE_KEY = 'site-lang';

function isLang(value: string | null): value is Lang {
  return value === 'kz' || value === 'ru' || value === 'en' || value === 'zh';
}

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // localStorage may be unavailable (e.g. private mode); fall back to default
  }
  return DEFAULT_LANG;
}

function lookup(dict: unknown, path: string[]): unknown {
  let current: unknown = dict;
  for (const key of path) {
    if (current === null || typeof current !== 'object') return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

/**
 * Translate helper: t('nav.about') or t('achievements.labels', item.place).
 * Falls back to English when a key is missing in the active language.
 */
export type TFn = {
  (path: string, ...args: (string | number)[]): string;
};

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Increments whenever the language changes, to retrigger kinetic animations. */
  langEpoch: number;
  t: TFn;
  tr: <T>(path: string) => T;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStoredLang());
  const [langEpoch, setLangEpoch] = useState(0);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setLangEpoch((n) => n + 1);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore persistence failures
    }
  }, []);

  useEffect(() => {
    const htmlLang = LANGS.find((l) => l.code === lang)?.htmlLang ?? 'en';
    document.documentElement.lang = htmlLang;
    const dict = DICTS[lang] as { meta?: { title?: string } };
    if (dict.meta?.title) document.title = dict.meta.title;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const t: TFn = (path, ...args) => {
      const parts = path.split('.');
      let value: unknown =
        lookup(DICTS[lang], parts) ?? lookup(DICTS.en, parts);
      for (const arg of args) {
        if (value === null || typeof value !== 'object') return path;
        value = (value as Record<string, unknown>)[String(arg)];
      }
      return typeof value === 'string' ? value : path;
    };
    const tr = <T,>(path: string): T =>
      lookup(DICTS[lang], path.split('.')) as T;
    return { lang, setLang, langEpoch, t, tr };
  }, [lang, setLang, langEpoch]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
