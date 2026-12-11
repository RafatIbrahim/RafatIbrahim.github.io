import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

const fields = [
  'problem', 'challenge', 'contribution', 'solution', 'results', 'stack',
  'architecture', 'functionality', 'implemented', 'planned',
] as const;

type CaseStudyField = typeof fields[number];

export type CaseStudyData = {
  id: string;
  title: string;
  summary?: string;
  status?: string;
  preview?: { src: string; alt: string; width: number; height: number; caption?: string };
  repository?: string;
  demo?: string;
} & Partial<Record<CaseStudyField, string>>;

export default function CaseStudy({ item }: { item: CaseStudyData }) {
  const { t } = useTranslation();
  const details = fields.filter((field) => item[field]);
  const { preview, repository, demo } = item;

  return (
    <article className="project" id={item.id}>
      <div className="project-heading">
        <h4>{item.title}</h4>
        {item.status && <p className="project-status">{item.status}</p>}
      </div>
      {(item.summary || details.length > 0 || preview || repository || demo) && (
        <div className="project-content">
          {item.summary && <p className="project-summary">{item.summary}</p>}
          {preview && (
            <figure className="project-preview">
              <img src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" decoding="async" />
              {preview.caption && <figcaption>{preview.caption}</figcaption>}
            </figure>
          )}
          {details.length > 0 && (
            <dl>
              {details.map((field) => (
                <div key={field}>
                  <dt>{t(`projects.fields.${field}`)}</dt>
                  <dd>{item[field]}</dd>
                </div>
              ))}
            </dl>
          )}
          {(repository || demo) && (
            <div className="project-links portfolio-actions">
              {repository && <a className="portfolio-action" href={repository}>{t('projects.links.repository')}</a>}
              {demo && <a className="portfolio-action" href={demo}>{t('projects.links.demo')}</a>}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
