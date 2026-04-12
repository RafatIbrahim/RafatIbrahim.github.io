import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';
import { useTranslation } from "../i18n/TranslationProvider";

function Timeline() {
  const { direction, t } = useTranslation();
  const items = t('timeline.items') as Array<{ type: string; date: string; title: string; subtitle: string; description: string }>;

  return (
    <div id="history">
      <div className="items-container">
        <h1>{t('timeline.title')}</h1>
        <VerticalTimeline className={direction === 'rtl' ? 'timeline-rtl-layout' : ''} layout="2-columns" animate={true}>
          {items.map((item) => (
            <VerticalTimelineElement
              key={`${item.date}-${item.title}`}
              className={`vertical-timeline-element--${item.type}`}
              contentStyle={{
                background: 'white',
                color: 'rgb(39, 40, 34)',
                textAlign: direction === 'rtl' ? 'right' : 'left',
                direction,
              }}
              contentArrowStyle={{ borderRight: '7px solid  white' }}
              date={item.date}
              iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
              icon={<FontAwesomeIcon icon={item.type === 'education' ? faGraduationCap : faBriefcase} />}
            >
              <h3 className="vertical-timeline-element-title">{item.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">{item.subtitle}</h4>
              <p>{item.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
