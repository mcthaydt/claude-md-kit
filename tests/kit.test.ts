// The kit's own checks, run from the repo root: bun test ./tests/
// 1. Each kit rules file stays within nine tenths of its Rules length limit (Settings in CLAUDE.md), so a project
//    has room for its own lines without cutting kit words.
// 2. The hook files in hooks/ are the ones each kit ships in .claude/hooks/.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';

const ROOT = join(import.meta.dirname, '..');
const read = (...path: string[]) => readFileSync(join(ROOT, ...path), 'utf8');

// Rows at 120 columns; an empty line is one row (CLAUDE.md, Settings).
export const rows = (text: string) =>
  text.replace(/\n$/, '').split('\n').reduce((n, line) => n + Math.max(1, Math.ceil(line.length / 120)), 0);

const FILES: Record<string, string[]> = {
  'CLAUDE.md': ['CLAUDE.md'], 'REVIEW.md': ['REVIEW.md'],
  ...Object.fromEntries(['build', 'owner-updates', 'release', 'review', 'staged-path', 'visual-check', 'gauntlet']
    .map((skill) => [skill, ['.claude', 'skills', skill, 'SKILL.md']])),
};

test('rows counts lines at 120 columns', () => {
  expect(rows('a\n\n' + 'b'.repeat(121) + '\n')).toBe(4);
});

for (const kit of ['apps', 'games']) {
  describe(`${kit}: room under every limit`, () => {
    const settings = /Rules length: [^(]*\(rows at 120 columns: ([^)]*)\)/.exec(read(kit, 'CLAUDE.md'));
    test('CLAUDE.md names a limit for every rules file', () => {
      expect(settings).not.toBeNull();
      const named = settings![1].split(', ').map((item) => item.split(' ')[0]);
      expect(named.sort()).toEqual(Object.keys(FILES).sort());
    });
    const limits = Object.fromEntries((settings?.[1] ?? '').split(', ').map((item) => [item.split(' ')[0], Number(item.split(' ')[1])]));
    for (const [name, path] of Object.entries(FILES))
      test(`${name} stays within nine tenths of its limit`, () => {
        const used = rows(read(kit, ...path));
        expect([name, used <= Math.floor(limits[name] * 0.9)]).toEqual([name, true]);
      });
  });
}

describe('hooks: one copy, shipped in both kits', () => {
  for (const file of ['rules.mjs', 'rules.json', 'rules.test.ts', 'check.mjs', 'launch.mjs', 'permissions.test.ts'])
    for (const kit of ['apps', 'games'])
      test(`${kit}/.claude/hooks/${file} equals hooks/${file}`, () => {
        expect(read(kit, '.claude', 'hooks', file) === read('hooks', file)).toBe(true);
      });
});
