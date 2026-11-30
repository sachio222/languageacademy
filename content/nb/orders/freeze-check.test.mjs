// The Norwegian Unit 2 run refuses to score when a frozen file differs from FREEZE.md.
//   node --test content/nb/orders/freeze-check.test.mjs
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkFreeze, frozenList } from './freeze-check.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '..', '..', '..');
const FREEZE = join(HERE, 'FREEZE.md');

/** A scratch repository holding copies of every frozen file. */
function scratchCopy() {
  const dir = mkdtempSync(join(tmpdir(), 'nb-freeze-'));
  for (const { path } of frozenList(FREEZE)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    copyFileSync(join(REPO, path), join(dir, path));
  }
  return dir;
}

test('FREEZE.md lists the acceptance tools, both outside orders, the settings and the cognates', () => {
  const paths = frozenList(FREEZE).map((x) => x.path);
  for (const p of ['scripts/plan/accept/accept.mjs', 'scripts/plan/accept/book.mjs', 'scripts/plan/accept/score.mjs',
    'curriculum-graph/languages/nb/baselines/book.json', 'curriculum-graph/languages/nb/baselines/app.json',
    'curriculum-graph/languages/nb/settings.json', 'curriculum-graph/pairs/en-nb/cognates.json']) assert.ok(paths.includes(p), p);
  const tools = execFileSync('git', ['-C', REPO, 'ls-files', 'scripts/plan/accept'], { encoding: 'utf8' }).trim().split('\n');
  for (const t of tools) assert.ok(paths.includes(t), `${t} is under scripts/plan/accept/ and not frozen`);
  for (const x of frozenList(FREEZE)) assert.match(x.sha256, /^[0-9a-f]{64}$/);
});

test('a FREEZE file with several freezes is read by its newest list only', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nb-freeze-'));
  try {
    const f = join(dir, 'FREEZE.md');
    const a = 'a'.repeat(64); const b = 'b'.repeat(64);
    writeFileSync(f, `# first\n\n\`\`\`\n${a}  old/one.json\n${a}  old/two.json\n\`\`\`\n\n## second\n\n\`\`\`\n${b}  new/one.json\n\`\`\`\n`);
    assert.deepEqual(frozenList(f), [{ sha256: b, path: 'new/one.json' }]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('an unchanged copy passes', () => {
  const dir = scratchCopy();
  try {
    const r = checkFreeze({ repoRoot: dir, freezeFile: FREEZE });
    assert.equal(r.ok, true);
    assert.deepEqual(r.changed, []);
    assert.equal(r.checked, frozenList(FREEZE).length);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('one changed byte in a frozen file is named, and the check fails', () => {
  const dir = scratchCopy();
  try {
    const f = join(dir, 'curriculum-graph/languages/nb/baselines/book.json');
    writeFileSync(f, readFileSync(f, 'utf8').replace('"unit": 2', '"unit": 1'));
    const r = checkFreeze({ repoRoot: dir, freezeFile: FREEZE });
    assert.equal(r.ok, false);
    assert.deepEqual(r.changed.map((c) => c.path), ['curriculum-graph/languages/nb/baselines/book.json']);
    assert.equal(r.changed[0].why, 'sha256 differs');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a missing frozen file is named, and the check fails', () => {
  const dir = scratchCopy();
  try {
    rmSync(join(dir, 'scripts/plan/accept/score.mjs'));
    const r = checkFreeze({ repoRoot: dir, freezeFile: FREEZE });
    assert.equal(r.ok, false);
    assert.deepEqual(r.changed, [{ path: 'scripts/plan/accept/score.mjs', why: 'missing' }]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('run-unit2.mjs refuses to score, exit 2, when a frozen file differs', () => {
  const dir = scratchCopy();
  try {
    const f = join(dir, 'curriculum-graph/languages/nb/settings.json');
    writeFileSync(f, readFileSync(f, 'utf8') + '\n');
    const r = spawnSync(process.execPath, [join(HERE, 'run-unit2.mjs'), '--repo', dir], { encoding: 'utf8' });
    assert.equal(r.status, 2);
    assert.match(r.stderr, /refuses to score/);
    assert.match(r.stderr, /curriculum-graph\/languages\/nb\/settings\.json/);
    assert.doesNotMatch(r.stdout, /ACCEPTANCE/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the frozen files in this repository match FREEZE.md', () => {
  const r = checkFreeze({ repoRoot: REPO, freezeFile: FREEZE });
  assert.deepEqual(r.changed, []);
});
