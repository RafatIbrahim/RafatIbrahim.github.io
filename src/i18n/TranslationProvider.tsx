import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./translations/en.json";
import de from "./translations/de.json";
import ar from "./translations/ar.json";

type Locale = "en" | "de" | "ar";

type TranslationMap = typeof en;

const translations: Record<Locale, TranslationMap> = {
  en,
  de,
  ar,
};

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

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const savedLocale = window.localStorage.getItem("portfolio-locale");

    if (savedLocale === "en" || savedLocale === "de" || savedLocale === "ar") {
      return savedLocale;
    }

    return "en";
  });

  const direction = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const translatedTitle = getNestedValue(translations[locale], "meta.title");
    window.localStorage.setItem("portfolio-locale", locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.title = typeof translatedTitle === "string" ? translatedTitle : "Portfolio";
  }, [direction, locale]);

  const value = useMemo<TranslationContextValue>(() => ({
    locale,
    setLocale,
    direction,
    t: (path: string) => getNestedValue(translations[locale], path),
  }), [direction, locale]);

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);

  if (!context) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }

  return context;
}
