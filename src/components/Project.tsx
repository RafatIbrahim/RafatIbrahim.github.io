import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

import CaseStudy, { type CaseStudyData } from './CaseStudy';

function Project() {
  const { t } = useTranslation();

  return (
    <section className="site-section project-section" id="projects" tabIndex={-1}>
      <div className="page-shell">
        <h2 className="section-title">{t('projects.title')}</h2>
        <div className="project-group">
          {t('projects.items').map((item: CaseStudyData) => <CaseStudy key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}

export default Project;
