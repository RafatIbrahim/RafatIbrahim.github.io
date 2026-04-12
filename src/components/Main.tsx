import React, { useEffect, useState } from "react";
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import '../assets/styles/Main.scss';
import { useTranslation } from "../i18n/TranslationProvider";
import RoleTypewriter from "./RoleTypewriter";
import { FollowingEyes } from "./FollowingEyes";

function Main() {
  const { t } = useTranslation();
  const [eyesScale, setEyesScale] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / 240, 1);
      setEyesScale(1 - (progress * 0.5));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="container">
      <div
        className="hero-eyes-fixed-layer"
        style={{ transform: `scale(${eyesScale})` }}
      >
        <div className="hero-eyes-shell hero-eyes-floating">
          <FollowingEyes size={88} className="hero-eyes" />
        </div>
      </div>
      <div className="about-section">
        <div className="content">
          <div className="social_icons">
            <a href="mailto:rafatkhalid.29@gmail.com" aria-label="Send email to Rafat Khalid Ahmed Ibrahim"><EmailIcon /></a>
            <a href="tel:+4915222823373" aria-label="Call Rafat Khalid Ahmed Ibrahim"><PhoneIcon /></a>
          </div>
          <h1>{t('main.name')}</h1>
          <RoleTypewriter />

          <div className="mobile_social_icons">
            <a href="mailto:rafatkhalid.29@gmail.com" aria-label="Send email to Rafat Khalid Ahmed Ibrahim"><EmailIcon /></a>
            <a href="tel:+4915222823373" aria-label="Call Rafat Khalid Ahmed Ibrahim"><PhoneIcon /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
