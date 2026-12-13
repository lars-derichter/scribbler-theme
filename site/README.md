# theme.scribbler.md

The Scribbler Theme site, built with [Eleventy](https://www.11ty.dev) and
deployed to GitHub Pages by `.github/workflows/pages.yml`. It follows the
scribbler.md site in `../scribbler/site`.

```sh
npm ci
npm run serve   # http://localhost:8080, rebuilds on save
npm run build   # into _site/
npm test        # unit tests of lib/
npm run check   # after a build: every internal link and anchor resolves
```

Build and serve through these scripts, not with `npx eleventy` in this folder:
they run Eleventy from the repository root, because the site reads `../docs/`,
`../media/`, `../src/palettes.mjs` and `../CHANGELOG.md`.

The pages under `/docs/` are the files in `../docs/`, rendered as they are. The
list of published docs is `DOCS` in `lib/docs.js`; a new user doc goes there.
