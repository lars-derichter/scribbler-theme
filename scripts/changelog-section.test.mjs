import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { changelogSection } from './changelog-section.mjs';

const CHANGELOG = `# Changelog

All notable changes are documented here.

## [Unreleased]

## [0.2.0] - 2027-01-10

### Added

- Tags.

### Fixed

- A crash.

## [0.1.0] - 2026-12-07

### Added

- The outline.

[Unreleased]: https://example.com/compare/v0.2.0...HEAD
[0.2.0]: https://example.com/compare/v0.1.0...v0.2.0
[0.1.0]: https://example.com/releases/tag/v0.1.0
`;

// Prettier wraps a link definition whose URL does not fit on the line.
const WRAPPED = `## [0.1.0] - 2026-12-10

### Added

- The themes.
  Wrapped list text stays.

[Unreleased]:
  https://github.com/lars-derichter/scribbler-theme/compare/v0.1.0...HEAD
[0.1.0]: https://example.com/releases/tag/v0.1.0
`;

describe('changelogSection', () => {
  it('returns the body of a section up to the next one', () => {
    assert.equal(
      changelogSection(CHANGELOG, '0.2.0'),
      '### Added\n\n- Tags.\n\n### Fixed\n\n- A crash.\n',
    );
  });

  it('leaves out the link definitions after the last section', () => {
    assert.equal(
      changelogSection(CHANGELOG, '0.1.0'),
      '### Added\n\n- The outline.\n',
    );
  });

  it('leaves out a link definition that wraps onto a second line', () => {
    assert.equal(
      changelogSection(WRAPPED, '0.1.0'),
      '### Added\n\n- The themes.\n  Wrapped list text stays.\n',
    );
  });

  it('reads files with Windows line endings', () => {
    assert.equal(
      changelogSection(CHANGELOG.replace(/\n/g, '\r\n'), '0.1.0'),
      '### Added\n\n- The outline.\n',
    );
  });

  it('matches the version exactly', () => {
    assert.throws(() => changelogSection(CHANGELOG, '0.1'), {
      message: 'CHANGELOG.md has no section for 0.1.',
    });
  });

  it('refuses an empty section', () => {
    assert.throws(() => changelogSection(CHANGELOG, 'Unreleased'), {
      message: 'The CHANGELOG.md section for Unreleased is empty.',
    });
  });
});
