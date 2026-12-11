import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import CvLink from "./CvLink";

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
          <p className="hero-availability">{t('main.availability')}</p>
        </div>
        <div className="portfolio-actions">
          <a className="portfolio-action portfolio-action-primary" href="#projects">
            {t('main.viewProjects')} <span className="action-icon" aria-hidden="true">↗</span>
          </a>
          <CvLink />
          <a className="portfolio-action text-action" href="#contact">{t('nav.contact')}</a>
        </div>
      </div>
    </header>
  );
}

export default Main;
