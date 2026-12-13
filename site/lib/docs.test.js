import assert from 'node:assert/strict';
import { test } from 'node:test';
import markdownIt from 'markdown-it';
import { REPO, docLinks, rewriteHref, splitTitle } from './docs.js';

test('splitTitle takes the leading H1 off the body', () => {
  assert.deepEqual(splitTitle('# Fonts and settings\n\nText.\n'), {
    title: 'Fonts and settings',
    body: '\nText.\n',
  });
});

test('splitTitle leaves a document without H1 whole', () => {
  assert.deepEqual(splitTitle('Text.\n# Later\n'), {
    title: undefined,
    body: 'Text.\n# Later\n',
  });
});

test('a published doc becomes its page, anchor kept', () => {
  assert.equal(rewriteHref('typography.md', 'docs'), '/docs/typography/');
  assert.equal(
    rewriteHref('docs/typography.md#the-editor', ''),
    '/docs/typography/#the-editor',
  );
});

test('a screenshot is served from the site', () => {
  assert.equal(
    rewriteHref('../media/screenshots/paper.webp', 'docs'),
    '/media/screenshots/paper.webp',
  );
});

test('any other repository file points to GitHub', () => {
  assert.equal(rewriteHref('README.md', ''), `${REPO}/blob/main/README.md`);
  assert.equal(
    rewriteHref('../src/palettes.mjs', 'docs'),
    `${REPO}/blob/main/src/palettes.mjs`,
  );
});

test('absolute URLs, site paths and anchors stay as they are', () => {
  for (const href of ['https://scribbler.md', '/changelog/', '#the-editor']) {
    assert.equal(rewriteHref(href, 'docs'), href);
  }
});

test('docLinks rewrites only pages that set linkBase', () => {
  const md = markdownIt().use(docLinks);
  assert.match(
    md.render('[x](typography.md)', { linkBase: 'docs' }),
    /href="\/docs\/typography\/"/,
  );
  assert.match(md.render('[x](typography.md)'), /href="typography.md"/);
});
