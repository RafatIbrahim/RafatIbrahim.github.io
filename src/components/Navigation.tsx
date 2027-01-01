import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";

const navItems = [
  { label: 'nav.projects', href: '#projects' },
  { label: 'nav.expertise', href: '#expertise' },
  { label: 'nav.experience', href: '#history' },
  { label: 'nav.faq', href: '#faq' },
  { label: 'nav.contact', href: '#contact' },
];

function Navigation({ mode, modeChange }: { mode: 'dark' | 'light'; modeChange: () => void }) {
  const { locale, setLocale, t } = useTranslation();
  const menu = useRef<HTMLDialogElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('');
  const [atEnd, setAtEnd] = useState(false);
  const active = atEnd ? '#contact' : currentSection;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = document.querySelectorAll('main > .site-section, #top');
    // On tall screens the last section may never reach the navigation marker.
    const footer = document.querySelector('.site-footer');
    const endObserver = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting));
    if (footer) endObserver.observe(footer);
    let observer: IntersectionObserver;
    function observeSections() {
      observer?.disconnect();
      const marker = Math.round(window.innerHeight * 0.32);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrentSection('#' + entry.target.id);
        }
      }, { rootMargin: `-${marker}px 0px -${window.innerHeight - marker - 1}px 0px` });
      sections.forEach(section => observer.observe(section));
    }
    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      endObserver.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);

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
            {navItems.map(({ label, href }) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{t(label)}</a>)}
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
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => menu.current?.close()}>{t(label)}</a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}

export default Navigation;
