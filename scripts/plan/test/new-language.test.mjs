// new-language writes a starter pack: every file of the pack contract in an empty or skeleton shape, a pack.json
// with every file a draft, and a PACK-BRIEF.md that tells a model or an expert how to fill each file, in the
// contract's order. pack-check then fails on the starter and names each file still to fill.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkPack } from '../accept/pack-check.mjs';
import { packFiles } from '../accept/pack-contract.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const R = join(HERE, '..', '..', '..');
const CLI = join(R, 'scripts', 'plan', 'accept', 'new-language.mjs');

// A repository with only the shared graph files a pack is read against.
function emptyRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'la-new-'));
  mkdirSync(join(dir, 'curriculum-graph', 'core'), { recursive: true });
  for (const f of ['settings.json', 'functions.json']) cpSync(join(R, 'curriculum-graph', 'core', f), join(dir, 'curriculum-graph', 'core', f));
  return dir;
}
const run = (args) => { try { return { code: 0, out: execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; } };

test('new-language writes every file of the contract, and pack-check then names each file left to fill', async () => {
  const dir = emptyRepo();
  try {
    const r = run(['zzy', '--native', 'en', '--repo', dir]);
    assert.equal(r.code, 0, r.out);
    const contract = packFiles({ lang: 'zzy', native: 'en' });
    for (const f of contract.filter((x) => x.required)) assert.ok(existsSync(join(dir, f.path)), `${f.path} was not written`);
    const pack = JSON.parse(readFileSync(join(dir, 'curriculum-graph/languages/zzy/pack.json'), 'utf8'));
    assert.ok(Object.values(pack.files).every((e) => e.status === 'draft'));
    const { problems } = await checkPack({ repoRoot: dir, lang: 'zzy' });
    const named = [...new Set(problems.map((p) => p.file))].sort();
    const toFill = ['word-list', 'headwords', 'constructions', 'method-roles', 'settings', 'names', 'warm-up', 'book', 'app', 'level-A1', 'language', 'inflect', 'writing-notes', 'frequency']
      .map((k) => contract.find((f) => f.key === k).path).sort();
    assert.deepEqual(named, toFill, JSON.stringify(problems, null, 1));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('PACK-BRIEF.md covers every file of the contract in order, each with its four parts', () => {
  const dir = emptyRepo();
  try {
    assert.equal(run(['zzy', '--native', 'en', '--repo', dir]).code, 0);
    const brief = readFileSync(join(dir, 'curriculum-graph/languages/zzy/PACK-BRIEF.md'), 'utf8');
    let at = 0;
    for (const f of packFiles({ lang: 'zzy', native: 'en' })) {
      const i = brief.indexOf(`## \`${f.path}\``, at);
      assert.ok(i > at || (at === 0 && i >= 0), `${f.path} is missing or out of order`);
      const section = brief.slice(i, brief.indexOf('\n## ', i + 1) < 0 ? undefined : brief.indexOf('\n## ', i + 1));
      for (const part of ['What goes in it.', 'Sources.', 'How pack-check judges it.', 'Native-speaker sign-off.']) assert.ok(section.includes(part), `${f.path}: no "${part}"`);
      at = i;
    }
    assert.match(brief, /never (enter|in) the repository/i);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('new-language refuses a pack that exists, and a code that is not two or three lowercase letters', () => {
  const dir = emptyRepo();
  try {
    assert.equal(run(['zzy', '--native', 'en', '--repo', dir]).code, 0);
    const again = run(['zzy', '--native', 'en', '--repo', dir]);
    assert.equal(again.code, 1);
    assert.match(again.out, /already has a pack/);
    const digits = run(['zz2', '--native', 'en', '--repo', dir]);
    assert.equal(digits.code, 1);
    assert.match(digits.out, /two or three lowercase letters/);
    assert.equal(existsSync(join(dir, 'curriculum-graph/languages/zz2')), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
