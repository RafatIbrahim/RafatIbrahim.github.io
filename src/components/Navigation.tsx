import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";

const navItems = [
  { label: 'nav.experience', href: '#history' },
  { label: 'nav.projects', href: '#projects' },
  { label: 'nav.expertise', href: '#expertise' },
  { label: 'nav.contact', href: '#contact' },
];

function Navigation({ mode, modeChange }: { mode: 'dark' | 'light'; modeChange: () => void }) {
  const { locale, setLocale, t } = useTranslation();
  const menu = useRef<HTMLDialogElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    const desktop = window.matchMedia('(min-width: 900px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches && menu.current?.open) menu.current.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header className="site-bar">
      <div className="page-shell site-toolbar">
        <a className="site-wordmark" href="#top">
          <span className="site-mark" aria-hidden="true" />
          {t('main.name')}
        </a>
        <nav id="navigation" aria-label={t('nav.navigation')} className="site-navigation">
          <div className="desktop-nav-links">
            {navItems.map(({ label, href }) => <a key={href} href={href}>{t(label)}</a>)}
          </div>
          <div className="site-controls">
            <select aria-label={t('nav.language')} value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)}>
              <option value="en" lang="en">English</option>
              <option value="de" lang="de">Deutsch</option>
              <option value="ar" lang="ar">العربية</option>
            </select>
            <button
              type="button"
              className="site-icon-button"
              aria-label={t(mode === 'dark' ? 'nav.lightMode' : 'nav.darkMode')}
              onClick={modeChange}
            >
              <span className={mode === 'dark' ? 'sun-icon' : 'moon-icon'} aria-hidden="true">{mode === 'dark' ? '☀︎' : ''}</span>
            </button>
            <button
              type="button"
              className="site-icon-button mobile-menu-button"
              aria-label={t('nav.menu')}
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                menu.current?.showModal();
                setMobileOpen(true);
              }}
            >
              <span className="menu-icon" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>
      <dialog
        ref={menu}
        id="mobile-menu"
        className="site-drawer"
        aria-labelledby="mobile-menu-title"
        onClose={() => setMobileOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) menu.current?.close();
        }}
      >
        <nav id="mobile-navigation" aria-label={t('nav.navigation')}>
          <div className="drawer-heading">
            <strong id="mobile-menu-title">{t('nav.menu')}</strong>
            <button type="button" className="site-icon-button" aria-label={t('nav.closeMenu')} onClick={() => menu.current?.close()}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => menu.current?.close()}>{t(label)}</a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}

export default Navigation;
