# Scribbler Theme

The companion theme of [Scribbler](https://scribbler.md), the VS Code extension
for writing a novel, a thesis or any long text in plain markdown. Three quiet
color themes after the look of scribbler.md: a manuscript typed on bond paper
with a two-colour ribbon. Black ink for the text, the red half of the ribbon for
what you act on, and greys for everything else.

The documentation lives at [theme.scribbler.md](https://theme.scribbler.md).

![Scribbler Paper: a markdown scene in Courier Prime with red heading marks, and the Markdown preview beside it in Special Elite and Courier Prime](media/screenshots/paper.webp)

## Why Scribbler Theme

- **Made for prose.** Headings, emphasis, quotes, lists and links each get their
  own care. Code still reads well, in ink, red and a few greys, not a rainbow.
- **Red is for what you act on.** The cursor, links, list marks, heading marks
  and the active tab. The rest of the window stays on paper.
- **Readable by rule.** Every text colour meets WCAG AA against its background,
  and body text meets AAA. The build refuses a theme that falls short.
- **The preview matches.** The Markdown preview takes the typography of
  scribbler.md, with the typewriter fonts included.

## Made for Scribbler

Scribbler marks suggestions and comments in the text with
[CriticMarkup](https://scribbler.md/docs/review/). The themes colour those
marks: insertions in faded green, deletions in ribbon red, highlights in
highlighter yellow and comments in grey. You do not need Scribbler to use the
themes, and Scribbler works with any theme.

![An insertion on a faded green ground, a deletion struck through on pale red, a highlight in yellow and a comment in grey italics](media/screenshots/critic.webp)

## The variants

- **Scribbler Paper**: the colours of scribbler.md. Bond paper and black ink.
- **Scribbler Soft**: aged paper, greyer ink and lower contrast, for long
  sessions.
- **Scribbler Carbon**: dark. Warm charcoal, off-white ink, the ribbon lifted so
  it still reads.

![Scribbler Soft: the same scene on aged paper with greyer ink](media/screenshots/soft.webp)

![Scribbler Carbon: the same scene in off-white ink on warm charcoal, the red lifted](media/screenshots/carbon.webp)

## Install

Install Scribbler Theme from the
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=lars-derichter.scribbler-theme):
in VS Code, open the Extensions view, search for **Scribbler Theme** and click
**Install**. From a terminal:
`code --install-extension lars-derichter.scribbler-theme`.

VSCodium and other editors that use
[Open VSX](https://open-vsx.org/extension/lars-derichter/scribbler-theme) find
it there, under the same name. Every
[GitHub release](https://github.com/lars-derichter/scribbler-theme/releases/latest)
also carries it as a VSIX file: in the Extensions view, open the `…` menu,
choose **Install from VSIX…** and pick the file. A VSIX install does not update
itself.

Scribbler itself is a separate extension: see
[scribbler.md](https://scribbler.md) for how to install it.

## Quick start

1. Install the theme.
2. Run **Preferences: Color Theme** (Cmd+K Cmd+T, Ctrl+K Ctrl+T on Windows and
   Linux) and pick Scribbler Paper, Soft or Carbon.
3. Optional: install Courier Prime and set it as the font for markdown files.
   [Fonts and settings](docs/typography.md) shows how.

## The Markdown preview

Under a Scribbler theme the Markdown preview sets the headings in Special Elite
and the text in Courier Prime, on paper with a faint grain. The fonts come with
the extension, so there is nothing to install. Under any other theme the preview
looks as it always does. A small stylesheet changes its fonts and the width of
the text. [Fonts and settings](docs/typography.md#the-markdown-preview)

## Typography in the editor

A color theme cannot set the editor's font. For the full typewriter feel,
install Courier Prime once and add a few settings for markdown files; code keeps
your usual font. [Fonts and settings](docs/typography.md#the-editor)

## Known limitations

- **A theme cannot set the editor font.** The typewriter fonts in the editor
  take one install and a few settings.
- **The preview styling needs a Scribbler theme.** Under any other theme the
  preview looks as VS Code draws it, and the stylesheet variables do nothing.
- **The rich Markdown editor ignores the preview stylesheet.** It takes its
  fonts from the `markdown.preview.*` settings only.
- **Fonts named in a preview stylesheet must be installed.** Only Courier Prime
  and Special Elite come with the extension.

## Documentation

- [Fonts and settings](docs/typography.md)
- [Changelog](CHANGELOG.md)

## Development

Prerequisites: Node.js (current LTS or newer) and npm.

```sh
npm ci
npm run build     # themes/*.json and preview/palettes.css from src/palettes.mjs
npm run package   # the VSIX
```

The palettes live in `src/palettes.mjs` and their mapping onto VS Code's colours
in `src/theme.mjs`. Change those, not the generated files.
[AGENTS.md](AGENTS.md) lists every command and the project layout.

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
