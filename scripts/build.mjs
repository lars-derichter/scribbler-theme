// Writes themes/*.json from src/palettes.mjs, after checking every palette's
// text colours against WCAG contrast ratios. A palette that fails is not
// written and the build exits non-zero.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { palettes } from '../src/palettes.mjs';
import { buildTheme } from '../src/theme.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Foreground role, background role, minimum ratio. 7 is WCAG AAA for body
// text, 4.5 AA, 3 the floor for de-emphasised text and large type.
const checks = [
  ['ink', 'paper', 7],
  ['ink', 'tint', 7],
  ['muted', 'paper', 4.5],
  ['muted', 'tint', 4.5],
  ['ribbon', 'paper', 4.5],
  ['added', 'paper', 4.5],
  ['warning', 'paper', 4.5],
  ['comment', 'paper', 3],
  ['comment', 'tint', 3],
];

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

let failed = false;
mkdirSync(join(root, 'themes'), { recursive: true });

for (const [id, palette] of Object.entries(palettes)) {
  const report = checks.map(([fg, bg, min]) => {
    const ratio = contrast(palette[fg], palette[bg]);
    const ok = ratio >= min;
    if (!ok) failed = true;
    return `  ${ok ? 'ok  ' : 'FAIL'} ${`${fg}/${bg}`.padEnd(15)} ${ratio.toFixed(2).padStart(5)} (min ${min})`;
  });
  console.log(`${palette.name}\n${report.join('\n')}`);

  if (report.some((line) => line.includes('FAIL'))) continue;
  const file = join(root, 'themes', `scribbler-${id}-color-theme.json`);
  writeFileSync(file, JSON.stringify(buildTheme(palette), null, 2) + '\n');
}

if (failed) {
  console.error(
    '\nContrast check failed: no theme written for the palettes marked FAIL.',
  );
  process.exit(1);
}
