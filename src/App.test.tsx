import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { localeFromPath, translations } from './i18n/TranslationProvider';

test.each(['en', 'de', 'ar'] as const)('keeps professional case studies confidential in %s', locale => {
  const { container } = render(<App initialLocale={locale} />);
  const projects = translations[locale].projects;
  const group = container.querySelector('.project-group')!;
  expect(Array.from(container.querySelectorAll('#projects article'), article => article.id)).toEqual([
    'smart-reorder', 'shopware-production', 'product-data-validation', 'accounting-solutions', 'airbnb-management',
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
  render(<App />);

  const navigation = within(document.getElementById('navigation') as HTMLElement);
  expect(localeFromPath('/')).toBe('de');
  expect(localeFromPath('/de/')).toBe('de');
  expect(localeFromPath('/en/')).toBe('en');
  expect(localeFromPath('/ar/')).toBe('ar');
  expect(navigation.getByRole('combobox')).toHaveValue('de');
  fireEvent.change(navigation.getByRole('combobox'), { target: { value: 'en' } });
  expect(window.location.pathname).toBe('/en/');
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Experience', 'Projects', 'Expertise', 'Contact',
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
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Berufserfahrung', 'Projekte', 'Fachgebiete', 'Kontakt',
  ]);
  expect(screen.getByRole('link', { name: 'Projekte ansehen' })).toHaveAttribute('href', '#projects');
  expect(hero.getByRole('link', { name: 'Kontakt aufnehmen' })).toHaveAttribute('href', '#contact');
});
