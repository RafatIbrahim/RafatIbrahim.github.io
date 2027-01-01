import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { localeFromPath, translations } from './i18n/TranslationProvider';

test.each(['en', 'de', 'ar'] as const)('keeps professional case studies confidential in %s', locale => {
  const { container } = render(<App initialLocale={locale} />);
  const projects = translations[locale].projects;
  expect(container.querySelectorAll('#faq summary')).toHaveLength(6);
  expect(container.querySelectorAll('.role-responsibilities li')).toHaveLength(4);
  expect(container.querySelectorAll('footer a[hreflang]')).toHaveLength(3);
  const group = container.querySelector('.project-group')!;
  expect(Array.from(container.querySelectorAll('#projects article'), article => article.id)).toEqual([
    'accounting-solutions', 'airbnb-management', 'smart-reorder', 'product-data-validation',
  ]);
  for (const id of ['smart-reorder', 'product-data-validation']) {
    const articles = group.querySelectorAll('#' + id);
    expect(articles).toHaveLength(1);
    const article = articles[0];
    expect(article).toHaveTextContent(projects.confidentiality);
    expect(article.querySelector('.project-symbol')).toBeVisible();
    expect(article.querySelector('figure, .device-gallery, a, button, dialog')).toBeNull();
    expect(Array.from(article.querySelectorAll('dt'), label => label.textContent)).toEqual([
      projects.fields.objective, projects.fields.contribution, projects.fields.implementation, projects.fields.stack,
    ]);
  }
  expect(group.querySelectorAll('#accounting-solutions .device-screen')).toHaveLength(2);
});

test.each(['en', 'de', 'ar'] as const)('shows only paired rental screenshots without application links in %s', locale => {
  const { container } = render(<App initialLocale={locale} />);
  const rental = container.querySelector<HTMLElement>('#airbnb-management')!;
  const gallery = within(rental);
  expect(rental.querySelector('a')).toBeNull();
  const next = gallery.getByRole('button', { name: translations[locale].projects.gallery.next });
  const laptop = rental.querySelector('.laptop');
  const phone = rental.querySelector('.phone');
  for (const view of ['dashboard', 'reservations', 'analytics', 'expenses', 'wallet-ar', 'dashboard']) {
    expect(laptop?.querySelector('img')).toHaveAttribute('src', `/projects/airbnb/desktop/${view}.webp`);
    expect(phone?.querySelector('img')).toHaveAttribute('src', `/projects/airbnb/mobile/${view}.webp`);
    fireEvent.click(next);
  }
});

test('shows the portfolio navigation and localizes the service actions', () => {
  const profile = document.createElement('script');
  profile.type = 'application/ld+json';
  document.head.appendChild(profile);
  render(<App />);

  const navigation = within(document.getElementById('navigation') as HTMLElement);
  expect(localeFromPath('/')).toBe('de');
  expect(localeFromPath('/de/')).toBe('de');
  expect(localeFromPath('/en/')).toBe('en');
  expect(localeFromPath('/ar/')).toBe('ar');
  expect(navigation.getByRole('combobox')).toHaveValue('de');
  fireEvent.change(navigation.getByRole('combobox'), { target: { value: 'en' } });
  expect(window.location.pathname).toBe('/en/');
  expect(JSON.parse(profile.textContent!)).toMatchObject({
    inLanguage: 'en',
    url: 'https://rafatibrahim.github.io/en/',
    mainEntity: { jobTitle: translations.en.main.role },
  });
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Projects', 'Expertise', 'Experience', 'FAQ', 'Contact',
  ]);
  expect(screen.getByText('Full-Stack Software Developer', { selector: '.hero-role' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'View Projects' })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('heading', { name: 'Property Management System' })).toBeVisible();
  const hero = within(document.getElementById('top') as HTMLElement);
  expect(hero.getAllByRole('link').map(link => link.getAttribute('href'))).toEqual(['#projects', '#contact']);
  const contact = within(document.getElementById('contact') as HTMLElement);
  expect(contact.getAllByRole('link').map(link => link.getAttribute('href'))).toEqual([
    'mailto:rafatkhalid.29@gmail.com', 'tel:+4915222823373',
  ]);

  fireEvent.change(navigation.getByRole('combobox'), { target: { value: 'de' } });
  expect(window.location.pathname).toBe('/');
  expect(JSON.parse(profile.textContent!).inLanguage).toBe('de');
  profile.remove();
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Projekte', 'Fachgebiete', 'Berufserfahrung', 'FAQ', 'Kontakt',
  ]);
  expect(screen.getByRole('link', { name: 'Projekte ansehen' })).toHaveAttribute('href', '#projects');
  expect(hero.getByRole('link', { name: 'Kontakt aufnehmen' })).toHaveAttribute('href', '#contact');
});
