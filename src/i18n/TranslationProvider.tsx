import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./translations/en.json";
import de from "./translations/de.json";
import ar from "./translations/ar.json";

export type Locale = "en" | "de" | "ar";

export const localePaths: Record<Locale, string> = { en: "/", de: "/de/", ar: "/ar/" };
export const siteUrl = "https://rafatibrahim.github.io";
export const translations = { en, de, ar };

export function localeFromPath(pathname: string): Locale {
  const language = pathname.split("/")[1];
  return language === "de" || language === "ar" ? language : "en";
}

type TranslationContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string) => any;
  direction: "ltr" | "rtl";
};

const TranslationContext = createContext<TranslationContextValue | undefined>(undefined);

function getNestedValue(source: Record<string, any>, path: string) {
  return path.split(".").reduce((acc, key) => acc?.[key], source);
}

export function TranslationProvider({
  initialLocale, children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setCurrentLocale] = useState(initialLocale);
  const direction = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const restoreLocale = () => setCurrentLocale(localeFromPath(window.location.pathname));
    window.addEventListener("popstate", restoreLocale);
    return () => window.removeEventListener("popstate", restoreLocale);
  }, []);

  useEffect(() => {
    const { title, description } = translations[locale].meta;
    const canonical = siteUrl + localePaths[locale];
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    for (const [selector, content] of [
      ['name="description"', description],
      ['property="og:title"', title],
      ['property="og:description"', description],
      ['property="og:url"', canonical],
      ['name="twitter:title"', title],
      ['name="twitter:description"', description],
    ]) {
      document.querySelector(`meta[${selector}]`)?.setAttribute("content", content);
    }
  }, [direction, locale]);

  const value = useMemo<TranslationContextValue>(() => ({
    locale,
    setLocale: (next) => {
      if (next === locale) return;
      window.history.pushState(null, "", localePaths[next] + window.location.search + window.location.hash);
      setCurrentLocale(next);
    },
    direction,
    t: (path) => getNestedValue(translations[locale], path),
  }), [direction, locale]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) throw new Error("useTranslation must be used within TranslationProvider");
  return context;
}
