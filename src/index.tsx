import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.scss';
import './assets/styles/Main.scss';
import './assets/styles/Timeline.scss';
import './assets/styles/Project.scss';
import './assets/styles/Expertise.scss';
import './assets/styles/Contact.scss';
import './assets/styles/Footer.scss';
import App from './App';
import { localeFromPath } from './i18n/TranslationProvider';

const rootElement = document.getElementById('root') as HTMLElement;
const app = (
  <React.StrictMode>
    <App initialLocale={localeFromPath(window.location.pathname)} />
  </React.StrictMode>
);

if (rootElement.hasAttribute('data-prerendered')) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
