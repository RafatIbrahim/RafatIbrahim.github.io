import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

function Main() {
  const { t } = useTranslation();

  return (
    <header className="hero" id="top">
      <div className="hero-wave" aria-hidden="true" />
      <div className="page-shell hero-inner">
        <p className="hero-specialization">{t('main.specialization')}</p>
        <h1>{t('main.name')}</h1>
        <div className="hero-details">
          <p className="hero-role">{t('main.role')}</p>
          <p className="hero-degree">{t('main.degree')}</p>
          <p className="hero-availability">{t('main.intro')}</p>
        </div>
        <div className="portfolio-actions">
          <a className="portfolio-action portfolio-action-primary" href="#projects">
            {t('main.viewProjects')} <span className="action-icon" aria-hidden="true">↗</span>
          </a>
          <a className="portfolio-action text-action" href="#contact">{t('main.getInTouch')}</a>
        </div>
        <div className="hero-portrait">
          <img
            src="/portrait-540.webp"
            srcSet="/portrait-360.webp 360w, /portrait-540.webp 540w, /portrait-840.webp 840w, /portrait-1200.webp 1200w"
            sizes="(max-width: 700px) min(51vw, 220px), min(33vw, 420px)"
            width="540"
            height="720"
            alt={t('main.portraitAlt')}
          />
        </div>
      </div>
    </header>
  );
}

export default Main;
