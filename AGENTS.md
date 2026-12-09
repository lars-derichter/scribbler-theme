# AGENTS.md

Scribbler Theme is a VS Code color theme extension for writing prose, after the
look of the [scribbler.md](https://scribbler.md) site: bond paper, black ink and
the red half of a typewriter ribbon. Three variants (Paper, Soft, Carbon) and a
stylesheet that gives the Markdown preview the site's typography. It is the
companion of the Scribbler extension (`../scribbler`, repo
`lars-derichter/scribbler`), whose site defines the palette.

No runtime code: the extension is JSON themes, two CSS files and fonts.

## Commands

| Task                   | Command                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| Install                | `npm ci`                                                              |
| Build                  | `npm run build` (themes, preview palette, fonts; runs contrast check) |
| Generated files fresh? | `npm run check:generated` (build, then fail on any diff)              |
| Tests                  | `npm test` (`node --test`, `scripts/*.test.mjs`)                      |
| Format check / fix     | `npm run format:check` · `npm run format`                             |
| Package                | `npm run package` (build, then `vsce package` → VSIX)                 |
| Icon PNG               | `npm run icon` (`media/icon.svg` → `media/icon.png`, `rsvg-convert`)  |
| Icon SVG               | `uv run --with fonttools --with brotli python -I scripts/icon_svg.py` |

Run format check, tests and `check:generated` before every commit that touches
`src/`, `scripts/` or `preview/`. CI runs the same.

## Layout

- `src/palettes.mjs`: the three palettes. **The single source of every colour.**
- `src/theme.mjs`: palette → VS Code theme (`colors`, `tokenColors`,
  `semanticTokenColors`). The design rules below live here.
- `scripts/build.mjs`: writes `themes/*.json` and `preview/palettes.css`, copies
  the woff2 fonts and their licences from `@fontsource` into `preview/fonts/`,
  and fails if a palette misses a contrast minimum.
- `themes/`, `preview/palettes.css`, `preview/fonts/`: **generated, committed**
  (vsce packages them). Never edit by hand: change `src/` and rebuild. Prettier
  ignores them.
- `preview/scribbler.css`: the hand-written preview stylesheet.
- `scripts/changelog-section.mjs`: prints one version's CHANGELOG section, for
  the release notes. Tested in `scripts/changelog-section.test.mjs`.
- `scripts/icon_svg.py`: draws `media/icon.svg` from Special Elite's glyphs.
- `sample/`: `prose.md` and `code.ts` for checking a theme by eye. Not packaged.

## Design rules

- **Paper is the site.** Its six colours (`paper`, `ink`, `ribbon`, `muted`,
  `rule`, `tint`) are the values in `../scribbler/site/src/assets/css/site.css`.
  Do not change them without Lars's say-so. Soft and Carbon are derived
  variants; `comment`, `added`, `warning` and `highlight` are additions the site
  does not need.
- **Red is for what the writer acts on:** cursor, links, list marks, heading
  marks, focus, badges, active tab and activity markers. Chrome stays on `paper`
  or `tint`; no coloured status bar.
- **Prose first, code near-monochrome.** Markdown scopes get the care. Code: ink
  by default, red keywords, grey strings, italic grey comments. Do not add hues
  for code.
- **Contrast minimums** (WCAG, enforced by the build): ink on paper and tint 7,
  muted, ribbon, added and warning 4.5, comment 3. A palette change that fails
  is not written.
- Set the Scribbler extension's colours (`scribbler.critic.*`). VS Code shows
  "Property … is not allowed" for them in the theme JSON when Scribbler is not
  enabled; that is expected.
- **Fonts.** A theme cannot set the editor font; the README tells users how.
  `editor.*` settings are language-overridable, so the README snippet sits in
  `"[markdown]"`.

## The Markdown preview

`contributes["markdown.previewStyles"]` loads `preview/palettes.css` and
`preview/scribbler.css` for every theme, so every rule must stay under
`body[data-vscode-theme-id^='scribbler-']`. The webview sets that attribute to
the theme's settings id, which is the `id` of the theme in `package.json`
(`scribbler-paper` etc.). Renaming a theme id breaks the preview styling. Fonts
are referenced relative to the CSS file and declared under their own names
(`Scribbler Courier Prime`), so they work without an installed font.

## Icon

`media/icon.svg` follows Scribbler's icon: a 236 px rounded paper square with a
rule-grey border, a Special Elite glyph as an outline. Here: A in ink, a in
ribbon red. Change it through `scripts/icon_svg.py`, then `npm run icon`, and
commit both files. `rsvg-convert` is MacPorts `librsvg`.

## Packaging

- `.vscodeignore` is a denylist: a new file at the root ships unless it is
  listed. Check with `npx vsce ls` after adding files.
- `@vscode/vsce` is a dev dependency; call it via `npx vsce`.
- `engines.vscode` is `^1.90.0`: nothing in the extension needs more. Theme
  colour keys newer than that are ignored by older versions, which is harmless.
- Dependabot updates of `@fontsource/*` change the font files: run
  `npm run build` on the branch and commit the result, or CI fails on
  `check:generated`.
- Workflow `uses:` lines pin actions by full commit SHA with the tag in a
  comment, as in Scribbler. Look one up with
  `gh api repos/<owner>/<repo>/git/ref/tags/<tag>`.

## Cutting a release

Distribution is a VSIX on a GitHub release. The Marketplace listing is published
by hand by Lars; never run `vsce publish` yourself.

1. Move the `[Unreleased]` entries of `CHANGELOG.md` (Keep a Changelog) into a
   `## [X.Y.Z] - YYYY-MM-DD` section, keep an empty `[Unreleased]` above it,
   update the link definitions at the bottom, and bump `version` in
   `package.json` (semver).
2. Commit: `Release vX.Y.Z`. Push `main`.
3. Tag `vX.Y.Z` (annotated: `git tag -a vX.Y.Z -m "Scribbler Theme X.Y.Z"`) and
   push the tag. `.github/workflows/release.yml` runs two jobs:
   - **build**, with a read-only token the checkout does not keep: fails unless
     the tag is `v` + the package.json version, extracts the notes with
     `node scripts/changelog-section.mjs X.Y.Z` (fails on a missing or empty
     section), then runs `npm ci`, format check, tests, `check:generated` and
     `npm run package`, and uploads the VSIX and notes as artifact `release`;
   - **release**, the only job with `contents: write`, which checks out nothing
     and runs no project code: it creates the release with
     `gh release create --verify-tag` and the VSIX attached. A tag with a hyphen
     (`v1.0.0-beta.1`) makes a prerelease.
4. Verify without touching the user's own VS Code:
   `code --user-data-dir <tmp> --extensions-dir <tmp> --install-extension scribbler-theme-X.Y.Z.vsix`,
   then `--list-extensions --show-versions` with the same two options.
5. Tell Lars the release is up, so he can publish it to the Marketplace.

A failed run creates no release. Fix the cause in a new commit and release the
next patch version, or, if nobody can have fetched the tag yet, delete it
(`git push --delete origin vX.Y.Z` and `git tag -d vX.Y.Z`), tag the fix and
push again.

v0.1.0 was released by hand before the workflow existed.

## Rules

- One concern per commit, imperative subject ≤ 72 chars, no trailing period,
  body when the why is not obvious. End with the `Co-Authored-By` trailer given
  in your brief. Commit on `main`.
- Never rewrite pushed history, never force-push.
- User-facing changes get a line under `[Unreleased]` in `CHANGELOG.md` and, if
  they change how to use the themes, a README update.
- Markdown goes through prettier (repo config, wraps at 80).
- No em-dashes in docs, comments or the README.
- Shell: `rm`, `cp`, `mv` may be aliased to `-i`; use `-f` or `command rm`.
