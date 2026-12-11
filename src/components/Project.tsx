import React, { useEffect, useRef } from "react";
import { useTranslation } from "../i18n/TranslationProvider";

import CaseStudy, { type CaseStudyData } from './CaseStudy';

const groups = ['professional', 'personal'] as const;

function Project() {
  const { t } = useTranslation();
  const showcase = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!showcase.current || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('project-revealed');
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });

    showcase.current.querySelectorAll('.project').forEach((project) => observer.observe(project));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="site-section project-section" id="projects" tabIndex={-1} ref={showcase}>
      <div className="page-shell">
        <h2 className="section-title">{t('projects.title')}</h2>
        <div className="project-index">
          {groups.map((group) => {
            const items = t(`projects.groups.${group}.items`) as CaseStudyData[];

            return (
              <div className="project-group" key={group}>
                <h3 className="section-label">{t(`projects.groups.${group}.title`)}</h3>
                {items.map((item) => <CaseStudy key={item.id} item={item} />)}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Project;
