import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./translations/en.json";
import de from "./translations/de.json";
import ar from "./translations/ar.json";

export type Locale = "en" | "de" | "ar";

export const localePaths: Record<Locale, string> = { de: "/", en: "/en/", ar: "/ar/" };
export const siteUrl = "https://rafatibrahim.github.io";
export const translations = { en, de, ar };

export function profileSchema(locale: Locale) {
  const { main, expertise } = translations[locale];
  const url = siteUrl + localePaths[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': siteUrl + '/#rafat-ibrahim',
      name: main.name,
      jobTitle: main.role,
      url,
      sameAs: ['https://github.com/RafatIbrahim'],
      knowsAbout: ['Shopware 6', 'PHP', 'Symfony', 'E-commerce', 'Full-stack development'],
      makesOffer: Object.values(expertise.areas).map(area => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: area.title, description: area.description },
      })),
    },
  };
}

export function localeFromPath(pathname: string): Locale {
  const language = pathname.split("/")[1];
  return language === "en" || language === "ar" ? language : "de";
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
    const { title, description, imageAlt } = translations[locale].meta;
    const canonical = siteUrl + localePaths[locale];
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.title = title;
    const profile = document.querySelector('script[type="application/ld+json"]');
    if (profile) profile.textContent = JSON.stringify(profileSchema(locale));
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    for (const [selector, content] of [
      ['name="description"', description],
      ['property="og:title"', title],
      ['property="og:description"', description],
      ['property="og:url"', canonical],
      ['property="og:image:alt"', imageAlt],
      ['name="twitter:image:alt"', imageAlt],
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
