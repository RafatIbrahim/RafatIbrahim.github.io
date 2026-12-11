import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

type TimelineItem = {
  type: string;
  date: string;
  title: string;
  subtitle: string;
  description?: string;
  responsibilities?: string[];
};

function Timeline() {
  const { t } = useTranslation();
  const [current, ...history] = t('timeline.items') as TimelineItem[];
  const education = history.filter((item) => item.type === 'education');
  const previousRoles = history.filter((item) => item.type === 'work');
  const responsibilities = t('timeline.responsibilities') as string[];

  const renderEntry = (item: TimelineItem) => (
    <li className="timeline-entry" key={item.title}>
      <p className="timeline-date">{item.date}</p>
      <div>
        <h4>{item.title}</h4>
        <p className="timeline-employer">{item.subtitle}</p>
        {item.description && <p>{item.description}</p>}
        {item.responsibilities && (
          <ul className="timeline-responsibilities">
            {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
        )}
      </div>
    </li>
  );

  return (
    <section className="site-section" id="history" tabIndex={-1}>
      <div className="page-shell">
        <h2 className="section-title">{t('timeline.title')}</h2>
        <article className="current-role">
          <div>
            <p className="current-role-status">{current.date}</p>
            <h3>{current.title}</h3>
            {current.subtitle && <p className="timeline-employer">{current.subtitle}</p>}
            <dl className="role-stack">
              <dt>{t('projects.fields.stack')}</dt>
              <dd>{t('timeline.stack')}</dd>
            </dl>
          </div>
          <ul className="role-responsibilities">
            {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
        </article>
        <div className="career-history">
          <div>
            <h3 className="section-label">{t('timeline.previous')}</h3>
            <ol className="career-timeline">{previousRoles.map(renderEntry)}</ol>
          </div>
          <div>
            <h3 className="section-label">{t('timeline.education')}</h3>
            <ul className="career-timeline">{education.map(renderEntry)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
