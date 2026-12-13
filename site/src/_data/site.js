import fs from 'node:fs';
import { DOCS, REPO } from '../../lib/docs.js';

const pkg = JSON.parse(
  fs.readFileSync(new URL('../../../package.json', import.meta.url), 'utf8'),
);

export default {
  title: 'Scribbler theme',
  url: 'https://theme.scribbler.md',
  description:
    'The companion theme of Scribbler: three quiet VS Code color themes for writing prose, after the typescript look of scribbler.md.',
  version: pkg.version,
  repo: REPO,
  scribbler: 'https://scribbler.md',
  marketplace: `https://marketplace.visualstudio.com/items?itemName=${pkg.publisher}.${pkg.name}`,
  openVsx: `https://open-vsx.org/extension/${pkg.publisher}/${pkg.name}`,
  releases: `${REPO}/releases/latest`,
  coffee: 'https://buymeacoffee.com/larsderichter',
  docs: DOCS,
};
