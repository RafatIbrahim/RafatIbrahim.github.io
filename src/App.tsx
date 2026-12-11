import React, {useState, useEffect} from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  Contact,
  Navigation,
  Footer,
} from "./components";
import { type Locale, TranslationProvider, useTranslation } from "./i18n/TranslationProvider";

function AppContent() {
    const { direction, locale, t } = useTranslation();
    const [mode, setMode] = useState<'dark' | 'light'>('dark');

    useEffect(() => {
        if (!window.location.hash) return;
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }, []);

    return (
    <div className={`main-container ${mode}-mode`} dir={direction} lang={locale}>
        <a className="skip-link" href="#main-content">{t('nav.skipToContent')}</a>
        <Navigation mode={mode} modeChange={() => setMode((current) => current === 'dark' ? 'light' : 'dark')} />
        <main id="main-content" tabIndex={-1}>
            <Main />
            <Timeline />
            <Project />
            <Expertise />
            <Contact />
        </main>
        <Footer />
    </div>
    );
}

function App({ initialLocale = "en" }: { initialLocale?: Locale }) {
  return (
    <TranslationProvider initialLocale={initialLocale}>
      <AppContent />
    </TranslationProvider>
  );
}

export default App;
