import React, { useEffect, useRef } from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faJs } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import '../assets/styles/Expertise.scss';
import { useTranslation } from "../i18n/TranslationProvider";

const icons = [faReact, faDocker, faJs];
gsap.registerPlugin(ScrollTrigger);

function Expertise() {
  const { t } = useTranslation();
  const sections = t('expertise.sections') as Array<{ title: string; description: string; chips: string[] }>;
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const words = section.querySelectorAll<HTMLElement>(".chip-word");

    if (!words.length) {
      return;
    }

    gsap.set(words, { opacity: 0, y: 16, scale: 0.96 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 78%",
        end: "bottom 25%",
        scrub: 0.85,
      },
    });

    timeline.to(words, {
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.06,
      ease: "power2.out",
      duration: 1.2,
    });

    timeline.to(words, {
      opacity: 0,
      y: -12,
      stagger: 0.035,
      ease: "power2.inOut",
      duration: 0.9,
    }, "+=0.35");

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, [sections]);

  return (
    <div className="container" id="expertise">
      <div className="skills-container" ref={sectionRef}>
        <h1>{t('expertise.title')}</h1>
        <div className="skills-grid">
          {sections.map((section, index) => (
            <div className="skill" key={section.title}>
              <FontAwesomeIcon icon={icons[index]} size="3x" />
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <div className="flex-chips">
                <span className="chip-title chip-word">{t('expertise.stackLabel')}</span>
                {section.chips.map((label, chipIndex) => (
                  <Chip key={`${section.title}-${chipIndex}`} className='chip chip-word' label={label} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
