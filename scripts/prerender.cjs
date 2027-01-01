const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

process.env.NODE_ENV = 'production';
require('react-scripts/config/env');

const React = require('react');
const { renderToString } = require('react-dom/server');
const { publicUrlOrPath } = require('react-scripts/config/paths');

const output = path.join(__dirname, '../build');
const template = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
const { files: assets } = JSON.parse(fs.readFileSync(path.join(output, 'asset-manifest.json'), 'utf8'));
const wavePreloads = [
  ['static/media/bg-dark-mobile.webp', '(max-width: 700px)'],
  ['static/media/bg-dark.webp', '(width > 700px)'],
].map(([key, media]) => {
  if (!assets[key]) throw new Error(`Missing hero asset: ${key}`);
  return `<link rel="preload" href="${assets[key]}" as="image" type="image/webp" fetchpriority="high" media="${media}" />`;
});
const metadataSlot = /<meta name="portfolio-meta-start"[^>]*>[\s\S]*?<meta name="portfolio-meta-end"[^>]*>/;
const appSlot = '<div id="root"></div>';

if (!metadataSlot.test(template) || !template.includes(appSlot)) {
  throw new Error('Missing prerender placeholders in build/index.html');
}

const cache = path.join(__dirname, '../node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const compiled = fs.mkdtempSync(path.join(cache, 'portfolio-render-'));
const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

try {
  execFileSync(process.execPath, [
    require.resolve('typescript/bin/tsc'), '--noEmit', 'false',
    '--module', 'commonjs', '--rootDir', 'src', '--outDir', compiled,
  ], { stdio: 'inherit' });

  process.env.PUBLIC_URL = publicUrlOrPath.slice(0, -1);
  const App = require(path.join(compiled, 'App.js')).default;
  const { localePaths, siteUrl, translations } = require(path.join(compiled, 'i18n/TranslationProvider.js'));
  const locales = Object.keys(localePaths);
  const image = siteUrl + '/social-preview.jpg';
  const alternates = [...locales, 'x-default'].map((locale) => {
    const href = locale === 'x-default' ? '/' : localePaths[locale];
    return `<link rel="alternate" hreflang="${locale}" href="${siteUrl + href}" />`;
  });

  for (const locale of locales) {
    const { meta, main } = translations[locale];
    const url = siteUrl + localePaths[locale];
    const properties = {
      'og:type': 'profile',
      'og:title': meta.title,
      'og:description': meta.description,
      'og:url': url,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': 'Rafat Ibrahim · Shopware 6 & E-Commerce',
    };
    const named = {
      description: meta.description,
      'twitter:card': 'summary_large_image',
      'twitter:title': meta.title,
      'twitter:description': meta.description,
      'twitter:image': image,
      'twitter:image:alt': properties['og:image:alt'],
    };
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      inLanguage: locale,
      mainEntity: {
        '@type': 'Person',
        '@id': siteUrl + '/#rafat-ibrahim',
        name: translations.en.main.name,
        jobTitle: main.role,
        url: siteUrl + '/',
        sameAs: ['https://github.com/RafatIbrahim'],
        knowsAbout: ['Shopware 6', 'PHP', 'Symfony', 'E-commerce', 'Full-stack development'],
      },
    };
    const metadata = [
      `<title>${escape(meta.title)}</title>`,
      `<link rel="canonical" href="${url}" />`,
      ...alternates,
      ...wavePreloads,
      ...Object.entries(properties).map(([key, value]) => `<meta property="${key}" content="${escape(value)}" />`),
      ...Object.entries(named).map(([key, value]) => `<meta name="${key}" content="${escape(value)}" />`),
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    ];
    const app = renderToString(React.createElement(App, { initialLocale: locale }));
    const html = template
      .replace('<html lang="de" dir="ltr">', `<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">`)
      .replace(metadataSlot, () => metadata.join('\n'))
      .replace(appSlot, () => `<div id="root" data-prerendered>${app}</div>`);
    const folder = path.join(output, '.' + localePaths[locale]);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'index.html'), html);
  }

  // Preserve existing German bookmarks with the root URL as their canonical page.
  fs.mkdirSync(path.join(output, 'de'), { recursive: true });
  fs.copyFileSync(path.join(output, 'index.html'), path.join(output, 'de/index.html'));

  const urls = locales.map((locale) => `  <url><loc>${siteUrl + localePaths[locale]}</loc></url>`);
  fs.writeFileSync(path.join(output, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'));
  console.log('Prerendered English, German and Arabic pages and sitemap.');
} finally {
  fs.rmSync(compiled, { recursive: true, force: true });
}
