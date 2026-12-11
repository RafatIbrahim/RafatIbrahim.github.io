import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="page-shell footer-layout">
        <p>{t('footer.text')}</p>
        <a href="#top">{t('footer.backToTop')} <span className="action-icon" aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

export default Footer;
