// Screenshots for the README and the site, in media/screenshots/:
// <variant>.webp for each palette (sample/prose.md in the editor, the Markdown
// preview beside it) and critic.webp (Scribbler's CriticMarkup marks under
// Paper). Lossless WebP, because the preview's paper grain makes PNGs of
// over a megabyte; needs cwebp (MacPorts webp). Drives the installed VS Code with Playwright, in a throwaway profile
// with this repo's VSIX and Scribbler from the Marketplace installed. The
// sample sits in a one-scribble Scribbler project, because Scribbler colours
// CriticMarkup only in its own projects. The editor settings are the README's,
// so Courier Prime must be installed.
// Not run in CI.
//
// Usage: npm run screenshots
// VSCODE_APP overrides the VS Code app (default: /Applications/Visual Studio Code.app).

import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { _electron as electron } from 'playwright-core';
import { format } from 'prettier';
import { palettes } from '../src/palettes.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const app = process.env.VSCODE_APP ?? '/Applications/Visual Studio Code.app';
const executable = join(app, 'Contents/MacOS/Code');
const cli = join(app, 'Contents/Resources/app/bin/code');
const out = join(root, 'media/screenshots');
const size = { width: 1280, height: 800 };
const mod = process.platform === 'darwin' ? 'Meta' : 'Control';

const tmp = mkdtempSync(join(tmpdir(), 'scribbler-shots-'));
const userDir = join(tmp, 'user');
const extDir = join(tmp, 'ext');
const work = join(tmp, 'manuscript');
const scribble = join(work, 'draft', 'the-ribbon.md');
const vsix = join(tmp, 'scribbler-theme.vsix');
const settingsFile = join(userDir, 'User/settings.json');

// The workbench.colorTheme value is the theme's id from package.json.
function settings(themeId) {
  return {
    'workbench.colorTheme': themeId,
    'window.autoDetectColorScheme': false,
    'workbench.startupEditor': 'none',
    'workbench.tips.enabled': false,
    'workbench.secondarySideBar.defaultVisibility': 'hidden',
    'workbench.editor.enablePreview': false,
    'window.restoreWindows': 'none',
    'window.commandCenter': false,
    'chat.disableAIFeatures': true,
    'security.workspace.trust.enabled': false,
    'telemetry.telemetryLevel': 'off',
    'update.mode': 'none',
    'extensions.ignoreRecommendations': true,
    'git.enabled': false,
    'breadcrumbs.enabled': false,
    '[markdown]': {
      'editor.fontFamily': "'Courier Prime', 'Courier New', monospace",
      'editor.fontSize': 16,
      'editor.lineHeight': 1.6,
      'editor.wordWrap': 'bounded',
      'editor.wordWrapColumn': 72,
      'editor.lineNumbers': 'off',
      'editor.minimap.enabled': false,
      'editor.renderLineHighlight': 'none',
      'editor.guides.indentation': false,
    },
    'markdown.preview.fontSize': 16,
    'markdown.preview.frontMatter': 'hide',
  };
}

// Playwright writes PNG; cwebp turns it into lossless WebP in media/.
function save(png, name) {
  const file = join(out, `${name}.webp`);
  execFileSync('cwebp', ['-quiet', '-lossless', '-m', '6', png, '-o', file]);
  console.log(`media/screenshots/${name}.webp`);
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One VS Code per shot: a theme switched in a running window does not
// always repaint before the screenshot.
async function withVSCode(themeId, shoot) {
  writeFileSync(settingsFile, JSON.stringify(settings(themeId), null, 2));
  const vscode = await electron.launch({
    executablePath: executable,
    args: [
      '--user-data-dir',
      userDir,
      '--extensions-dir',
      extDir,
      '--skip-welcome',
      '--skip-release-notes',
      '--disable-workspace-trust',
      work,
      scribble,
    ],
  });
  try {
    const page = await vscode.firstWindow();
    await vscode.evaluate(({ BrowserWindow }, { width, height }) => {
      const win = BrowserWindow.getAllWindows()[0];
      win.setContentSize(width, height);
      win.center();
    }, size);
    const editor = page.locator('.monaco-editor .view-lines').first();
    await editor.waitFor({ timeout: 60000 });
    await wait(2000);
    if (await page.locator('.part.sidebar').isVisible()) {
      await page.keyboard.press(`${mod}+B`);
    }
    await editor.click();
    await shoot(page);
  } finally {
    await vscode.close();
  }
}

try {
  mkdirSync(join(userDir, 'User'), { recursive: true });
  for (const folder of ['draft', 'notes', 'trash']) {
    mkdirSync(join(work, folder), { recursive: true });
  }
  writeFileSync(
    join(work, 'scribbler.yaml'),
    [
      'version: 1',
      'title: The Ribbon',
      'sections:',
      '  - id: draft',
      '    title: Draft',
      '    folder: draft',
      '    children:',
      '      - { id: ribb, file: the-ribbon.md }',
      '  - { id: notes, title: Notes, folder: notes, children: [] }',
      '  - { id: trash, title: Trash, folder: trash, kind: trash, children: [] }',
      '',
    ].join('\n'),
  );
  mkdirSync(out, { recursive: true });

  // The sample is wrapped at 80 for the repo; in the shots the editor wraps
  // the paragraphs, as it does for a writer's one-line paragraphs. The
  // prettier-ignore before the CriticMarkup paragraph goes too, so that
  // paragraph is joined like the rest.
  const sample = readFileSync(join(root, 'sample/prose.md'), 'utf8');
  const prose = await format(
    sample.replace(/^<!-- prettier-ignore -->\n/m, ''),
    {
      parser: 'markdown',
      proseWrap: 'never',
    },
  );
  writeFileSync(scribble, prose);

  execFileSync('npx', ['vsce', 'package', '--out', vsix], {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  for (const ext of [vsix, 'lars-derichter.scribbler']) {
    execFileSync(
      cli,
      [
        '--user-data-dir',
        userDir,
        '--extensions-dir',
        extDir,
        '--install-extension',
        ext,
      ],
      { stdio: 'ignore' },
    );
  }

  for (const id of Object.keys(palettes)) {
    await withVSCode(`scribbler-${id}`, async (page) => {
      await page.keyboard.press(`${mod}+Home`);
      await page.keyboard.press(`${mod}+K`);
      await page.keyboard.press('V');
      await page.locator('.webview').first().waitFor({ timeout: 30000 });
      await wait(4000);
      const png = join(tmp, `${id}.png`);
      await page.screenshot({ path: png });
      save(png, id);
    });
  }

  // The CriticMarkup paragraph, editor only. The cursor goes to the end of
  // the line after the next blank line, outside the crop, so neither the
  // cursor nor a highlighted word shows.
  const line = prose.split('\n').findIndex((l) => l.includes('{++')) + 3;
  await withVSCode('scribbler-paper', async (page) => {
    await page.keyboard.press('Control+G');
    await page.keyboard.type(String(line));
    await page.keyboard.press('Enter');
    await page.keyboard.press('End');
    await wait(3000);
    const group = await page
      .locator('.editor-group-container')
      .first()
      .boundingBox();
    const target = await page
      .locator('.view-line', { hasText: 'The landlord' })
      .first()
      .boundingBox();
    const png = join(tmp, 'critic.png');
    await page.screenshot({
      path: png,
      clip: {
        x: group.x,
        y: target.y - 12,
        width: Math.min(group.width, 780),
        height: target.height * 4 + 32,
      },
    });
    save(png, 'critic');
  });
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
