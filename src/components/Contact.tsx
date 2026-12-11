import React from 'react';
import CvLink from "./CvLink";
import { useTranslation } from "../i18n/TranslationProvider";

function Contact() {
  const { t } = useTranslation();
  const priorityLanguages = t('contact.languagePriority') as string[];
  const languages = t('contact.languageItems') as Array<{ name: string; level: string }>;
  const sortedLanguages = [...languages].sort((a, b) => {
    const rank = (name: string) => {
      const index = priorityLanguages.indexOf(name);
      return index === -1 ? priorityLanguages.length : index;
    };

    return rank(a.name) - rank(b.name) || a.name.localeCompare(b.name);
  });

  return (
    <section className="site-section contact-section" id="contact" tabIndex={-1}>
      <div className="page-shell contact-layout">
        <div className="contact-intro">
          <h2 className="section-title">{t('contact.title')}</h2>
          <p>{t('contact.intro')}</p>
          <a className="contact-email" href="mailto:rafatkhalid.29@gmail.com">
            <bdi>rafatkhalid.29@gmail.com</bdi><span className="action-icon" aria-hidden="true">↗</span>
          </a>
          <div className="portfolio-actions">
            <CvLink />
            <a className="portfolio-action text-action" href="https://github.com/RafatIbrahim">
              GitHub <span className="action-icon" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="contact-details">
          <dl>
            <div>
              <dt>{t('contact.location')}</dt>
              <dd>{t('contact.locationValue')}</dd>
            </div>
            <div>
              <dt>{t('contact.phone')}</dt>
              <dd><a href="tel:+4915222823373"><bdi>+49 152 22823373</bdi></a></dd>
            </div>
          </dl>
          <h3>{t('contact.languages')}</h3>
          <ul className="contact-languages">
            {sortedLanguages.map((language) => (
              <li key={language.name}><span>{language.name}</span><span>{language.level}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Contact;
