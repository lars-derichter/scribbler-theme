# Scribbler Theme

Quiet color themes for writing prose in VS Code, after the look of
[scribbler.md](https://scribbler.md): a manuscript typed on bond paper with a
two-colour ribbon. Black ink for the text, the red half of the ribbon for what
you act on (the cursor, links, list marks, heading marks), and greys for
everything else.

The themes are made for markdown. Code still reads well, but it gets ink, red
and a few greys, not a rainbow.

## Install

Every way works on Windows, macOS and Linux.

### From the Marketplace

Open the Extensions view in VS Code, search for **Scribbler Theme** and click
**Install**. Or install it from its
[Marketplace page](https://marketplace.visualstudio.com/items?itemName=lars-derichter.scribbler-theme).

### From Open VSX

VSCodium and other editors that use Open VSX find it under the same name: search
for **Scribbler Theme** in the Extensions view, or see its
[Open VSX page](https://open-vsx.org/extension/lars-derichter/scribbler-theme).

### From a VSIX file

1. Download `scribbler-theme-<version>.vsix` from the
   [latest GitHub release](https://github.com/lars-derichter/scribbler-theme/releases/latest).
2. In VS Code, open the Extensions view, click its `…` menu and choose **Install
   from VSIX…**, or run **Extensions: Install from VSIX…** from the Command
   Palette, and pick the file.

From a terminal: `code --install-extension scribbler-theme-<version>.vsix`.

A VSIX install does not update itself: download the next release when there is
one.

## The variants

- **Scribbler Paper**: the site's colours. Bond paper and black ink.
- **Scribbler Soft**: aged paper, greyer ink and lower contrast, for long
  sessions.
- **Scribbler Carbon**: dark. Warm charcoal, off-white ink, the ribbon lifted so
  it still reads.

Every text colour meets WCAG AA against its background; body text meets AAA. The
build checks this and refuses to write a theme that falls short.

Pick one with **Preferences: Color Theme** (`Ctrl+K Ctrl+T`, on macOS
`Cmd+K Cmd+T`).

## The Markdown preview

Under a Scribbler theme the Markdown preview takes the site's typography as
well: Special Elite for the headings, Courier Prime for the text, on paper with
a faint grain. The fonts come with the extension, so this works on Windows,
macOS and Linux without installing anything. Under any other theme the preview
looks as it always does.

### Adjusting the preview

`markdown.preview.fontSize` and `markdown.preview.lineHeight` set the size of
the text and the space between lines. For other fonts or a wider or narrower
measure, write a small stylesheet, for example `scribbler-preview.css`:

```css
body {
  --scribbler-text: 'iA Writer Quattro S', 'Courier Prime', monospace;
  --scribbler-measure: 76ch;
}
```

and point `markdown.styles` at it:

```jsonc
"markdown.styles": ["/Users/me/scribbler-preview.css"]
```

In your user settings the path must be absolute. In a project's
`.vscode/settings.json` it can be relative to the project folder. The variables:

| Variable              | Sets                     | Default                   |
| --------------------- | ------------------------ | ------------------------- |
| `--scribbler-text`    | body text, `h3` to `h6`  | Courier Prime             |
| `--scribbler-display` | `h1` and `h2`            | Special Elite             |
| `--scribbler-code`    | inline code, code blocks | the same as the body text |
| `--scribbler-measure` | the width of the text    | `68ch`                    |

A font named there must be installed on your system. The variables do nothing
under other themes.

## Typography in the editor

A color theme cannot set the editor's font. For the full typewriter feel,
install Courier Prime once and add the settings below. Both steps are optional:
the colours stand on their own.

### Install Courier Prime

Download it from [Google Fonts](https://fonts.google.com/specimen/Courier+Prime)
(**Get font**, then **Download all**) and unzip it.

- **Windows**: select the four `.ttf` files, right-click and choose **Install
  for all users**.
- **macOS**: double-click each `.ttf` file and choose **Install** in Font Book.
  With Homebrew: `brew install --cask font-courier-prime`.
- **Linux**: copy the `.ttf` files to `~/.local/share/fonts/` and run
  `fc-cache -f`.

Restart VS Code afterwards.

### Settings

Open **Preferences: Open User Settings (JSON)** and add:

```jsonc
"[markdown]": {
  "editor.fontFamily": "'Courier Prime', 'Courier New', 'Nimbus Mono PS', 'Liberation Mono', monospace",
  "editor.fontSize": 16,
  "editor.lineHeight": 1.6,
  "editor.wordWrap": "wordWrapColumn",
  "editor.wordWrapColumn": 72,
  "editor.lineNumbers": "off",
  "editor.minimap.enabled": false,
  "editor.renderLineHighlight": "none",
  "editor.guides.indentation": false
},
"markdown.preview.fontSize": 16
```

The settings apply to markdown files only, so code keeps your usual font. The
font list falls back to Courier New on Windows and macOS, and to the URW or
Liberation monospace fonts most Linux desktops have, if Courier Prime is
missing. Drop the last five editor lines if you like line numbers and a minimap.

## Scribbler

The themes colour the CriticMarkup marks of the
[Scribbler](https://marketplace.visualstudio.com/items?itemName=lars-derichter.scribbler)
extension: insertions in faded green, deletions in ribbon red, highlights in
highlighter yellow and comments in grey. You do not need Scribbler to use the
themes.

## Licence and notices

Scribbler Theme is released under the [MIT licence](LICENSE).

The Markdown preview bundles two typefaces:

- [Courier Prime](https://fonts.google.com/specimen/Courier+Prime) by Alan
  Dague-Greene, licensed under the
  [SIL Open Font License 1.1](https://openfontlicense.org). The VSIX includes
  the licence as `preview/fonts/LICENSE-courier-prime.txt`.
- [Special Elite](https://fonts.google.com/specimen/Special+Elite) by Brian J.
  Bonislawsky (Astigmatic), licensed under the
  [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The VSIX
  includes the licence as `preview/fonts/LICENSE-special-elite.txt`. The letters
  in the icon are drawn from it.

## Building

```sh
npm ci
npm run build     # themes/*.json and preview/palettes.css from src/palettes.mjs
npm run package   # the VSIX
```

The palettes live in `src/palettes.mjs` and their mapping onto VS Code's colours
in `src/theme.mjs`. Change those, not the generated files.
