import React from "react";
import DescriptionIcon from '@mui/icons-material/Description';
import DownloadIcon from '@mui/icons-material/Download';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import '../assets/styles/Files.scss';
import { useTranslation } from "../i18n/TranslationProvider";

const icons = [<DescriptionIcon />, <WorkIcon />, <WorkIcon />, <SchoolIcon />];

function Files() {
  const { locale, t } = useTranslation();
  const documents = t('files.items') as Array<{ title: string; description: string; slug: string }>;

  return (
    <div className="container" id="files">
      <div className="items-container">
        <div className="files-section">
          <h1>{t('files.title')}</h1>
          <p>{t('files.intro')}</p>
          <div className="files-grid">
            {documents.map((document, index) => (
              <a
                key={document.slug}
                className="file-card"
                href={`${process.env.PUBLIC_URL}/files/${locale}/${document.slug}.md`}
                target="_blank"
                rel="noreferrer"
                download
              >
                <div className="file-card-header">
                  <div className="file-icon">{icons[index]}</div>
                  <DownloadIcon />
                </div>
                <h2>{document.title}</h2>
                <p>{document.description}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Files;
