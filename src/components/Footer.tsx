import React from "react";
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import '../assets/styles/Footer.scss';
import { useTranslation } from "../i18n/TranslationProvider";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer>
      <div>
        <a href="mailto:rafatkhalid.29@gmail.com" aria-label="Send email to Rafat Khalid Ahmed Ibrahim"><EmailIcon /></a>
        <a href="tel:+4915222823373" aria-label="Call Rafat Khalid Ahmed Ibrahim"><PhoneIcon /></a>
      </div>
      <p>{t('footer.text')}</p>
    </footer>
  );
}

export default Footer;
