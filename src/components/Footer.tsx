import React from "react";
import { localePaths, useTranslation } from "../i18n/TranslationProvider";

function Footer() {
  const { t, locale } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="page-shell footer-layout">
        <p>{t('footer.text')}</p>
        <nav className="language-links" aria-label={t('nav.language')}>
          {(['de', 'en', 'ar'] as const).map(lang => (
            <a key={lang} href={localePaths[lang]} hrefLang={lang} lang={lang} aria-current={lang === locale ? 'page' : undefined}>
              {{ de: 'Deutsch', en: 'English', ar: 'العربية' }[lang]}
            </a>
          ))}
        </nav>
        <a href="#top">{t('footer.backToTop')} <span className="action-icon" aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

export default Footer;
