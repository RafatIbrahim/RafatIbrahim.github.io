# Portfolio context

Keep this file under 100 lines. Update it only when relevant architectural information changes.

## Stack and entry points

- Static React 18 portfolio with TypeScript, Sass, Create React App (`react-scripts`), Jest and React Testing Library. CI uses Node.js 22.
- `public/index.html` supplies the HTML template. `src/index.tsx` loads styles and hydrates prerendered pages or mounts the development app.
- `src/App.tsx` composes sections and manages the theme. Components live in `src/components/`.
- `src/index.scss` defines global styles and theme variables. Section styles live in `src/assets/styles/`.
- `scripts/prerender.cjs` runs after the production build and generates localized HTML, metadata and the sitemap in `build/`.

## Conventions

- `src/i18n/TranslationProvider.tsx` handles locale, direction and metadata. Keep keys aligned in `src/i18n/translations/{en,de,ar}.json`. German uses `/` with `/de/` retained as an alias. English uses `/en/` and Arabic uses `/ar/` with RTL.
- Preserve dark and light themes, responsive layouts, accessible labels and reduced-motion behavior.
- `Project.tsx` renders professional and personal groups from translations. Keep project IDs stable across locales for anchors and visual mappings.
- `CaseStudy.tsx` renders individual entries. `ProjectSymbol.tsx` supplies illustrations. `DeviceGallery.tsx` maps IDs to desktop and optional mobile images under `public/projects/`.
- Keep confidential entries free of private screenshots, source code and application links. Use only approved public assets.
- Root `assets/` is ignored and intended for private material. Files under `public/` are copied to the build. Check output for sensitive files before release.

## Commands

- Install from the lockfile with `npm ci`. Start the local server with `npm start` (default port 3000).
- Focused test example: `npm test -- --watchAll=false --runInBand src/App.test.tsx`.
- Full tests: `npm test -- --watchAll=false --runInBand`.
- Production verification: `npm run build`. The build script uses POSIX environment syntax. On Windows with Git Bash, run `npm.cmd --script-shell="C:\Program Files\Git\bin\bash.exe" run build`.
- GitHub Pages uses `.github/workflows/pages.yml` and publishes `build/`. Keep deployment separate from local verification and obtain publication approval first.
