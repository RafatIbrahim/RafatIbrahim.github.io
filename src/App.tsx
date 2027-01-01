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
        if (typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(entries => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                target.classList.add('is-revealed');
                observer.unobserve(target);
            }
        });
        const targets = [
            '.site-section', '.section-title', '.section-label', '.current-role', '.timeline-entry',
            '.project-heading', '.project-content', '.project-symbol', '.project-preview',
            '.faq-item', '.expertise-area', '.contact-intro > p', '.contact-email', '.contact-details dl > div',
            '.contact-details h3', '.contact-languages li',
        ];
        document.querySelectorAll(targets.join(',')).forEach(element => {
            if (!element.classList.contains('is-revealed')) observer.observe(element);
        });
        return () => observer.disconnect();
    }, [locale]);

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
            <Project />
            <Expertise />
            <Timeline />
            <section id="faq" className="site-section" tabIndex={-1}>
              <div className="page-shell">
                <h2 className="section-title">{t('faq.title')}</h2>
                {t('faq.items').map(([question, answer]: string[]) => (
                  <details className="faq-item" key={question}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </section>
            <Contact />
        </main>
        <Footer />
    </div>
    );
}

function App({ initialLocale = "de" }: { initialLocale?: Locale }) {
  return (
    <TranslationProvider initialLocale={initialLocale}>
      <AppContent />
    </TranslationProvider>
  );
}

export default App;
