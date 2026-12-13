# Fonts and settings

A color theme sets colours, not fonts. The Markdown preview is the exception:
under a Scribbler theme it takes the typography of scribbler.md, with the fonts
included. The editor keeps the font you chose, until you change two settings.
Everything on this page is optional: the colours stand on their own.

> **Using the [Scribbler extension](https://scribbler.md)?** Its
> [writing setup](https://scribbler.md/docs/writing-setup/) sets up the editor
> for you, font included.

## The editor

### Install Courier Prime

The editor can only use fonts installed on your computer. Download Courier Prime
from [Google Fonts](https://fonts.google.com/specimen/Courier+Prime) (**Get
font**, then **Download all**) and unzip it.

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

The settings apply to markdown files only, so code keeps your usual font. If
Courier Prime is missing, the font list falls back to Courier New on Windows and
macOS, and to the URW or Liberation monospace fonts most Linux desktops have.
Drop the last five editor lines if you like line numbers and a minimap.

## The Markdown preview

Under a Scribbler theme the preview sets the headings in Special Elite and the
text in Courier Prime, on paper with a faint grain. Both fonts come with the
extension, so this works on Windows, macOS and Linux without installing
anything. Under any other theme the preview looks as it always does.

### Size and line height

`markdown.preview.fontSize` sets the size of the text and
`markdown.preview.lineHeight` the space between lines. The defaults are 14 and
1.6.

### Other fonts and the measure

For other fonts, or a wider or narrower measure, write a small stylesheet, for
example `scribbler-preview.css`:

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
`.vscode/settings.json` it can be relative to the project folder.

| Variable              | Sets                     | Default                   |
| --------------------- | ------------------------ | ------------------------- |
| `--scribbler-text`    | body text, `h3` to `h6`  | Courier Prime             |
| `--scribbler-display` | `h1` and `h2`            | Special Elite             |
| `--scribbler-code`    | inline code, code blocks | the same as the body text |
| `--scribbler-measure` | the width of the text    | `68ch`                    |

A font named in the stylesheet must be installed on your computer: only Courier
Prime and Special Elite come with the extension. The variables do nothing under
other themes.

### The rich Markdown editor

VS Code's rich Markdown editor, where you edit the formatted text instead of the
markdown source, does not load the preview's stylesheet. It takes its fonts from
`markdown.preview.fontFamily`, `markdown.preview.fontSize` and
`markdown.preview.lineHeight`. To get Courier Prime there, install it and set
`markdown.preview.fontFamily` to `'Courier Prime', monospace`.
