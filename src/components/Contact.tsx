import React from 'react';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';
import '../assets/styles/Contact.scss';
import { useTranslation } from "../i18n/TranslationProvider";

function Contact() {
  const { t } = useTranslation();
  const priorityLanguages = t('contact.languagePriority') as string[];
  const allLanguages = t('contact.languageItems') as Array<{ name: string; level: string }>;

  const sortedLanguages = [...allLanguages].sort((a, b) => {
    const aPriority = priorityLanguages.indexOf(a.name);
    const bPriority = priorityLanguages.indexOf(b.name);

    if (aPriority === -1 && bPriority === -1) {
      return a.name.localeCompare(b.name);
    }

    if (aPriority === -1) {
      return 1;
    }

    if (bPriority === -1) {
      return -1;
    }

    return aPriority - bPriority;
  });

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.intro')}</p>

          <div className="contact-info-grid">
            <a className="contact-card" href="mailto:rafatkhalid.29@gmail.com">
              <EmailIcon />
              <div>
                <h2>{t('contact.email')}</h2>
                <p>rafatkhalid.29@gmail.com</p>
              </div>
            </a>

            <a className="contact-card" href="tel:+4915222823373">
              <PhoneIcon />
              <div>
                <h2>{t('contact.phone')}</h2>
                <p>+49 152 22823373</p>
              </div>
            </a>

            <div className="contact-card">
              <LocationOnIcon />
              <div>
                <h2>{t('contact.location')}</h2>
                <p>{t('contact.locationValue')}</p>
              </div>
            </div>

            <div className="contact-card">
              <LanguageIcon />
              <div>
                <h2>{t('contact.languages')}</h2>
                <div className="language-list">
                  {sortedLanguages.map((language) => (
                    <span
                      key={language.name}
                      className={`language-pill${priorityLanguages.includes(language.name) ? ' language-pill-primary' : ''}`}
                    >
                      {language.name}
                      <strong>{language.level}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
