// The three variants for the home page, with the colours straight from
// src/palettes.mjs, the single source of every colour.
import { palettes } from '../../../src/palettes.mjs';

const about = {
  paper: 'The colours of scribbler.md. Bond paper and black ink.',
  soft: 'Aged paper, greyer ink and lower contrast, for long sessions.',
  carbon:
    'Dark. Warm charcoal, off-white ink, the ribbon lifted so it still reads.',
};

export default Object.entries(palettes).map(([id, palette]) => ({
  id,
  name: palette.name,
  about: about[id],
  swatches: ['paper', 'ink', 'ribbon', 'muted', 'rule', 'tint'].map((role) => ({
    role,
    hex: palette[role],
  })),
}));
