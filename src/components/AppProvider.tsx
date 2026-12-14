"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { translate, type Lang, type StrKey } from "@/lib/i18n";
import {
  FAV_KEY,
  LANG_KEY,
  parseIdList,
  pushRecent,
  RECENT_KEY,
  toggleFavourite,
} from "@/lib/prefs";

type InstallPrompt = Event & { prompt: () => Promise<void> };

type AppState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: StrKey) => string;
  favourites: string[];
  isFavourite: (id: string) => boolean;
  toggleFav: (id: string) => void;
  recent: string[];
  markRecent: (id: string) => void;
  canInstall: boolean;
  installApp: () => void;
  /** localStorage pora hoyeche kina — skeleton dekhanor jonno. */
  ready: boolean;
};

const AppContext = createContext<AppState>({
  lang: "bn",
  setLang: () => {},
  t: (key) => translate("bn", key),
  favourites: [],
  isFavourite: () => false,
  toggleFav: () => {},
  recent: [],
  markRecent: () => {},
  canInstall: false,
  installApp: () => {},
  ready: false,
});

export function useApp(): AppState {
  return useContext(AppContext);
}

function save(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* private mode — chupchap */
  }
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const installRef = useRef<InstallPrompt | null>(null);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "bn") setLangState(savedLang);
      setFavourites(parseIdList(window.localStorage.getItem(FAV_KEY)));
      setRecent(parseIdList(window.localStorage.getItem(RECENT_KEY)));
    } catch {
      /* ignore */
    }
    setReady(true);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      installRef.current = e as InstallPrompt;
      setCanInstall(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "bn";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    save(LANG_KEY, next);
  }, []);

  const toggleFav = useCallback((id: string) => {
    setFavourites((prev) => {
      const next = toggleFavourite(prev, id);
      save(FAV_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const markRecent = useCallback((id: string) => {
    setRecent((prev) => {
      const next = pushRecent(prev, id);
      save(RECENT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const installApp = useCallback(() => {
    installRef.current?.prompt().catch(() => {});
  }, []);

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      t: (key) => translate(lang, key),
      favourites,
      isFavourite: (id) => favourites.includes(id),
      toggleFav,
      recent,
      markRecent,
      canInstall,
      installApp,
      ready,
    }),
    [lang, setLang, favourites, toggleFav, recent, markRecent, canInstall, installApp, ready],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
