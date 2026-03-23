"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { type Lang, translate, getArray } from "@/lib/i18n";
import type { translations } from "@/lib/i18n";

type TranslationKey = keyof (typeof translations)["en"];
type Params = Record<string, string | number>;
export type Theme = "dark" | "light";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: TranslationKey, params?: Params) => string;
  arr: (key: TranslationKey) => string[];
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const storedLang = localStorage.getItem("moodify-lang") as Lang | null;
    if (storedLang && ["en", "pt", "es"].includes(storedLang)) setLangState(storedLang);

    const storedTheme = localStorage.getItem("moodify-theme") as Theme | null;
    const initial: Theme = storedTheme === "light" ? "light" : "dark";
    setThemeState(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("moodify-lang", l);
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      localStorage.setItem("moodify-theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  };

  const t = (key: TranslationKey, params?: Params) => translate(lang, key, params);
  const arr = (key: TranslationKey) => getArray(lang, key);

  return (
    <LangContext.Provider value={{ lang, setLang, theme, toggleTheme, t, arr }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
