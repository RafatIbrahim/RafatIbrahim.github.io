import React from "react";
import { useTranslation } from "../i18n/TranslationProvider";

const cvUrl = process.env.REACT_APP_CV_URL;

export default function CvLink() {
  const { t } = useTranslation();

  return cvUrl ? (
    <a className="portfolio-action" href={cvUrl} download>{t('cv.download')}</a>
  ) : (
    <a className="portfolio-action" href="mailto:rafatkhalid.29@gmail.com">{t('cv.request')}</a>
  );
}
