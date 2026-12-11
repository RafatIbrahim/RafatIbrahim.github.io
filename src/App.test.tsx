import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows the portfolio navigation and localizes the hiring content', () => {
  render(<App />);

  const navigation = within(document.getElementById('navigation') as HTMLElement);
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Experience', 'Selected Work', 'Expertise', 'Contact',
  ]);
  expect(screen.getByText('Full-Stack Software Developer', { selector: '.hero-role' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'View Projects' })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('heading', { name: 'Airbnb Management Application' })).toBeVisible();
  const cvUrl = process.env.REACT_APP_CV_URL;
  const cvLinks = screen.getAllByRole('link', { name: cvUrl ? 'Download CV' : 'Request CV' });
  expect(cvLinks).toHaveLength(2);
  cvLinks.forEach((link) => {
    expect(link).toHaveAttribute('href', cvUrl || 'mailto:rafatkhalid.29@gmail.com');
    if (cvUrl) expect(link).toHaveAttribute('download');
  });

  fireEvent.change(navigation.getByRole('combobox'), { target: { value: 'de' } });
  expect(navigation.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Berufserfahrung', 'Projekte', 'Fachgebiete', 'Kontakt',
  ]);
  expect(screen.getByRole('link', { name: 'Projekte ansehen' })).toHaveAttribute('href', '#projects');
});
