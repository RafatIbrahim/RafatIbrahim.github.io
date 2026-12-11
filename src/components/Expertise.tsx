import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

const areas = ['shopware', 'backend', 'frontend'];

function Expertise() {
  const { t } = useTranslation();

  return (
    <section className="site-section" id="expertise" tabIndex={-1}>
      <div className="page-shell">
        <h2 className="section-title">{t('expertise.title')}</h2>
        <div className="expertise-list">
          {areas.map((id) => (
            <div className="expertise-area" key={id}>
              <h3>{t(`expertise.areas.${id}.title`)}</h3>
              <p>{t(`expertise.areas.${id}.description`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
