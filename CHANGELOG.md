# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-13

### Added

- Scribbler theme is on
  [Open VSX](https://open-vsx.org/extension/lars-derichter/scribbler-theme), for
  VSCodium and other editors that don't use the Visual Studio Marketplace.
- The Markdown preview's fonts and measure can be changed with a stylesheet in
  `markdown.styles`: `--scribbler-text`, `--scribbler-display`,
  `--scribbler-code` and `--scribbler-measure`. See
  [Fonts and settings](https://theme.scribbler.md/docs/typography/).

### Changed

- The extension's homepage is [theme.scribbler.md](https://theme.scribbler.md),
  the theme's own site.
- The Markdown preview follows `markdown.preview.lineHeight`. The default stays
  1.6.

## [0.1.0] - 2026-12-10

### Added

- Three color themes: Scribbler Paper (the scribbler.md colours), Scribbler Soft
  (aged paper, lower contrast) and Scribbler Carbon (dark).
- The Markdown preview takes the scribbler.md typography under a Scribbler
  theme: Special Elite headings and Courier Prime text, bundled.
- Colours for the Scribbler extension's CriticMarkup marks.
- An icon: a typewriter Aa on paper, the a in ribbon red.

[Unreleased]:
  https://github.com/lars-derichter/scribbler-theme/compare/v1.0.0...HEAD
[1.0.0]:
  https://github.com/lars-derichter/scribbler-theme/compare/v0.1.0...v1.0.0
[0.1.0]: https://github.com/lars-derichter/scribbler-theme/releases/tag/v0.1.0
