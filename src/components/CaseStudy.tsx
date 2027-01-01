import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import DeviceGallery, { galleries } from './DeviceGallery';

import ProjectSymbol from './ProjectSymbol';

const fields = [
  'objective', 'problem', 'challenge', 'contribution', 'implementation', 'solution', 'results', 'stack',
  'architecture', 'functionality', 'implemented', 'planned', 'verification',
] as const;

type CaseStudyField = typeof fields[number];

export type CaseStudyData = {
  id: string;
  title: string;
  confidential?: boolean;
  summary?: string;
  status?: string;
  preview?: { src: string; alt: string; width: number; height: number; caption?: string };
  repository?: string;
  demo?: string;
  website?: string;
  screens?: string[][];
  galleryCaption?: string;
} & Partial<Record<CaseStudyField, string>>;

export default function CaseStudy({ item }: { item: CaseStudyData }) {
  const { t } = useTranslation();
  const details = fields.filter((field) => item[field]);
  const { preview, repository, demo, website } = item;
  const slides = item.confidential ? [] : galleries[item.id]?.length ? galleries[item.id] :
    preview ? [{ desktop: preview.src, alt: preview.alt }] : [];
  const hasSymbol = item.confidential;
  const layout = item.confidential ? 'project with-visual confidential-project' : hasSymbol || slides.length ? 'project with-visual' : 'project';

  return (
    <article className={layout} id={item.id}>
      {hasSymbol && <ProjectSymbol id={item.id} />}
      {slides.length > 0 && (
        <figure className="project-preview">
          <DeviceGallery slides={slides} title={item.title} screens={item.screens} />
          {(item.galleryCaption || preview?.caption) && <figcaption>{item.galleryCaption || preview?.caption}</figcaption>}
        </figure>
      )}
      <div className="project-heading">
        <h3>{item.title}</h3>
        {item.status && <p className="project-status">{item.status}</p>}
      </div>
      {(item.summary || details.length > 0 || preview || repository || demo || website) && (
        <div className="project-content">
          {item.summary && <p className="project-summary">{item.summary}</p>}
          {details.length > 0 && (
            <details className="technical-details">
              <summary>{t('projects.details')}</summary>
              <dl>
                {details.map((field) => (
                  <div key={field}>
                    <dt>{t(`projects.fields.${field}`)}</dt>
                    <dd>{field === 'stack' && item.confidential ? <bdi dir="ltr">{item[field]}</bdi> : item[field]}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
          {item.confidential && (
            <p className="confidentiality">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
              </svg>
              {t('projects.confidentiality')}
            </p>
          )}
          {!item.confidential && (repository || demo || website) && (
            <div className="project-links portfolio-actions">
              {website && (
                <a className="portfolio-action portfolio-action-primary" href={website} target="_blank" rel="noopener noreferrer">
                  {t('projects.links.live')} <span className="action-icon" aria-hidden="true">↗</span>
                </a>
              )}
              {repository && <a className="portfolio-action" href={repository}>{t('projects.links.repository')}</a>}
              {demo && <a className="portfolio-action" href={demo}>{t('projects.links.demo')}</a>}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
