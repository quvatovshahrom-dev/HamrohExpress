/**
 * LanguageContext — идора кардани забони фаъол.
 *
 * Забон дар AsyncStorage нигоҳ дошта мешавад.
 * Ҳангоми тағйир ҳама component-ҳои обунабандшуда аз нав render мешаванд.
 */
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  dictionaries,
  translate,
  type Lang,
  type TKey,
  type Dict,
} from './index';

const STORAGE_KEY = 'hamroh_lang';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** тарҷумаи калиди фаъол (placeholder {{x}} низ кор мекунад) */
  t: (key: TKey, vars?: Record<string, string | number>) => string;
  /** dictionary-и фаъол барои истифодаи мустақим (t.foo) */
  dict: Dict;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ru');

  // А负载 забони нигоҳдошташударо аз AsyncStorage хонед
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored === 'en' || stored === 'ru' || stored === 'tg') {
          setLangState(stored);
        }
      } catch {
        // ignore — default 'ru' мемонад
      }
    })();
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    AsyncStorage.setItem(STORAGE_KEY, l).catch(() => {});
  }, []);

  const t = useCallback(
    (key: TKey, vars?: Record<string, string | number>) =>
      translate(lang, key, vars),
    [lang],
  );

  // dictionary-и фаъол (type-safe Proxy-и зинда мисли лоиҳаи веб)
  const dict = dictionaries[lang] as Dict;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

// Shortcut: тарҷумаи оддӣ бе hook (дар ҷойҳои ғайри component)
export function useT() {
  return useLanguage().t;
}
