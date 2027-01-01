# Rafat Ibrahim portfolio

A static React and TypeScript portfolio for Shopware and full-stack development.

## Local verification

Use Node.js 22.

```sh
npm ci
CI=true npm test -- --watchAll=false --runInBand
CI=true npm run build
```

Serve `build/` with a static server to check German (`/` and `/de/`), English (`/en/`),
Arabic (`/ar/`), and the email links for CV requests. Local documents and drafts
belong under the Git-ignored root `assets/` directory.

## GitHub Pages release

1. After publication is approved, open **Settings → Pages → Build and deployment**
   and set **Source** to **GitHub Actions** before pushing changes to the default
   branch. Use the workflow in this repository.
2. Review and push the release commit to `master`. Keep private files out of the
   commit.
3. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, select
   `master`, and run it. The workflow tests and builds the site, verifies that
   private files are absent, and publishes only `build/`.
4. Check the live homepage, `/en/`, `/de/`, `/ar/`, `/sitemap.xml`, and the CV email
   links after the workflow succeeds.
