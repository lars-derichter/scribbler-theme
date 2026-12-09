// The palettes. Paper is the scribbler.md site as it is: bond paper, black ink
// and the red half of a two-colour ribbon. The site needs no green, ochre or
// yellow; an editor does (diffs, warnings, find), so each palette adds a small
// signal set in the same faded register.

export const palettes = {
  paper: {
    name: 'Scribbler Paper',
    type: 'light',
    paper: '#fbfaf6',
    ink: '#1c1b19',
    ribbon: '#b3261e',
    muted: '#55524c',
    rule: '#9a968c',
    comment: '#7d7970',
    tint: '#efece3',
    added: '#4d6a2e',
    warning: '#8a5a00',
    highlight: '#f2d55c',
  },
  soft: {
    name: 'Scribbler Soft',
    type: 'light',
    // Aged paper and a worn ribbon: lower contrast for long sessions.
    paper: '#f3eee2',
    ink: '#3a3631',
    ribbon: '#a23b2f',
    muted: '#625d54',
    rule: '#a8a194',
    comment: '#7f796d',
    tint: '#e8e1d2',
    added: '#55693a',
    warning: '#80592a',
    highlight: '#ecd06a',
  },
  carbon: {
    name: 'Scribbler Carbon',
    type: 'dark',
    // Carbon paper: warm charcoal, off-white ink, the ribbon lifted to read.
    paper: '#1d1c1a',
    ink: '#ddd7cb',
    ribbon: '#e0705f',
    muted: '#a8a397',
    rule: '#6e6a62',
    comment: '#827d73',
    tint: '#272623',
    added: '#8fa56f',
    warning: '#c9995a',
    highlight: '#d9b84a',
  },
};
