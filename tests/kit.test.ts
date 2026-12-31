import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(path, 'utf8');
const versions = JSON.parse(read('versions.json'));
const RETIRED_OR_PRIVATE = /\.claude\/|merge_group|rules\.mjs|graphify|superpowers|ruken|mcthaydt/i;

function assertClean(path: string, allowSlots = false) {
  const text = read(path).replaceAll('github.com/mcthaydt/claude-md-kit', '');
  expect(text).not.toMatch(RETIRED_OR_PRIVATE);
  if (!allowSlots) expect(text).not.toContain('<!-- add-on:');
}

test('the distribution contains only current templates', () => {
  expect(versions).toEqual({ base: 23, apps: 15, games: 12 });
  expect(existsSync('hooks')).toBe(false);
  const coreFiles = readdirSync('core').sort();
  expect(coreFiles).toEqual([
    'agents-md.md', 'claude-md.md', 'gauntlet-md.md', 'one-prompt.md', 'owner-rules-md.md',
    'queue-md.md', 'review-md.md', 'start-here.md'
  ]);
  assertClean('README.md');
  for (const file of coreFiles) assertClean(`core/${file}`, true);
});

for (const kit of ['apps', 'games']) {
  test(`${kit} ships a complete project and its version record`, () => {
    const paths = readdirSync(kit, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile()).map(entry => `${entry.parentPath}/${entry.name}`);
    const expected = ['.agents/kit-version.json', 'AGENTS.md', 'CLAUDE.md', 'REVIEW.md',
      'docs/gauntlet.md', 'docs/owner-rules.md', 'docs/queue.md',
      'paste/default-stack.md', 'paste/one-prompt.md'];
    expect(paths.sort()).toEqual(expected.map(path => `${kit}/${path}`).sort());
    expect(JSON.parse(read(`${kit}/.agents/kit-version.json`))).toEqual({ base: versions.base, [kit]: versions[kit] });
    for (const path of paths) assertClean(path);
    expect(read(`${kit}/paste/one-prompt.md`)).toContain(`tag v${versions.base}`);
    expect(read(`${kit}/CLAUDE.md`)).toBe(read('core/claude-md.md'));
    const agents = read(`${kit}/AGENTS.md`);
    expect(agents.trim().split('\n').length).toBeLessThanOrEqual(70);
    expect(agents).toContain('poteto-mode');
    expect(agents).toContain('docs/gauntlet.md');
    expect(read(`${kit}/docs/gauntlet.md`)).toBe(read('core/gauntlet-md.md'));
    expect(agents).toContain(kit === 'apps' ? 'database migrations' : 'frame-time budget');
    expect(read(`${kit}/REVIEW.md`)).toContain(kit === 'apps' ? 'permission boundaries' : 'gamepad-only');
  });
}
