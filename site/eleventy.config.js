import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug } from 'github-slugger';
import markdownItAnchor from 'markdown-it-anchor';
import { DOCS, docLinks, splitTitle } from './lib/docs.js';
import { writeFontSubsets } from './lib/fonts.js';

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const read = (file) => fs.readFileSync(path.join(repoRoot, file), 'utf8');

// Eleventy runs from the repository root (see the scripts in package.json), so
// every path below is relative to it. The site uses docs/, media/, src/ and
// CHANGELOG.md from outside site/; Scribbler's site explains why serve runs
// from the root (Eleventy 3.1 writes stale pages for watched paths outside its
// working directory).
export default function (eleventyConfig) {
  eleventyConfig.amendLibrary('md', (md) => {
    // GitHub's heading ids, so links like typography.md#the-editor that work
    // on GitHub work here too.
    md.use(markdownItAnchor, { slugify: (s) => slug(s), tabIndex: false });
    md.use(docLinks);
  });

  // The docs stay in docs/ as plain markdown: each one becomes a virtual
  // template, rendered as markdown only (no template language, so braces in
  // examples come through as written).
  DOCS.forEach(({ slug: name }, index) => {
    const { title, body } = splitTitle(read(`docs/${name}.md`));
    eleventyConfig.addTemplate(`docs/${name}.md`, body, {
      title,
      pageNumber: index + 2,
      layout: 'page.njk',
      permalink: `/docs/${name}/`,
      linkBase: 'docs',
      templateEngineOverride: 'md',
    });
  });

  const changelog = splitTitle(read('CHANGELOG.md'));
  eleventyConfig.addTemplate('changelog.md', changelog.body, {
    title: changelog.title,
    description: 'What changed in each Scribbler theme release.',
    pageNumber: DOCS.length + 2,
    layout: 'page.njk',
    permalink: '/changelog/',
    linkBase: '',
    templateEngineOverride: 'md',
  });

  // The virtual templates are read when the config runs: reload it when a
  // source changes, so `npm run serve` shows edits to the docs and changelog.
  eleventyConfig.addWatchTarget('docs/*.md', { resetConfig: true });
  eleventyConfig.addWatchTarget('CHANGELOG.md', { resetConfig: true });

  eleventyConfig.addPassthroughCopy({
    'media/icon.png': 'assets/icon.png',
    'media/screenshots/*.webp': 'media/screenshots',
    'site/src/assets': 'assets',
    // Fonts, self-hosted from their npm packages, with their licences. Special
    // Elite and Reenie Beanie are subset after the build, below.
    'site/node_modules/@fontsource/courier-prime/files/courier-prime-latin-[47]00-*.woff2':
      'assets/fonts',
    'site/node_modules/@fontsource/reenie-beanie/LICENSE':
      'assets/fonts/LICENSE-reenie-beanie.txt',
    'site/node_modules/@fontsource/special-elite/LICENSE':
      'assets/fonts/LICENSE-special-elite.txt',
    'site/node_modules/@fontsource/courier-prime/LICENSE':
      'assets/fonts/LICENSE-courier-prime.txt',
  });

  // The display and handwriting fonts, cut down to what the pages use. The
  // handwriting is read from the built pages, so it follows the text.
  eleventyConfig.on('eleventy.after', ({ results }) =>
    writeFontSubsets({
      modulesDir: path.join(repoRoot, 'site/node_modules'),
      outDir: path.join(repoRoot, 'site/_site/assets/fonts'),
      pages: results
        .filter((r) => r.outputPath?.endsWith('.html'))
        .map((r) => r.content),
    }),
  );

  return {
    dir: {
      input: 'site/src',
      includes: '_includes',
      layouts: '_includes/layouts',
      data: '_data',
      output: 'site/_site',
    },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}
