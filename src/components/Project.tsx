import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/mock08.png';
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import '../assets/styles/Project.scss';
import { useTranslation } from "../i18n/TranslationProvider";

const projectImages = [mock10, mock09, mock08, mock07, mock06, mock05, mock04, mock03, mock02, mock01];
const projectLinks = [
  "mailto:rafatkhalid.29@gmail.com",
  "mailto:rafatkhalid.29@gmail.com",
  "tel:+4915222823373",
  "mailto:rafatkhalid.29@gmail.com",
  "mailto:rafatkhalid.29@gmail.com",
  "mailto:rafatkhalid.29@gmail.com",
  "mailto:rafatkhalid.29@gmail.com",
  "mailto:rafatkhalid.29@gmail.com",
  "tel:+4915222823373",
  "mailto:rafatkhalid.29@gmail.com"
];

function Project() {
  const { t } = useTranslation();
  const items = t('projects.items') as Array<{ title: string; description: string }>;

  return (
    <div className="projects-container" id="projects">
      <h1>{t('projects.title')}</h1>
      <div className="projects-grid">
        {items.map((item, index) => (
          <div className="project" key={item.title}>
            <a href={projectLinks[index]}><img src={projectImages[index]} className="zoom" alt={item.title} width="100%" /></a>
            <a href={projectLinks[index]}><h2>{item.title}</h2></a>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
