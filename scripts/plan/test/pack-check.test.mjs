// pack-check holds a language pack to its contract (scripts/plan/accept/pack-contract.mjs): every required file is
// there and well formed, and every cross-reference resolves. The zz test pack (scripts/graph/test/fixtures/lang-zz)
// is a whole pack and passes; the same pack with any one required file taken away fails and names that file; the
// French pack passes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkPack } from '../accept/pack-check.mjs';
import { packFiles } from '../accept/pack-contract.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const R = join(HERE, '..', '..', '..');
const ZZ = join(R, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
const FREQ = join(ZZ, 'frequency');
const CLI = join(R, 'scripts', 'plan', 'accept', 'pack-check.mjs');

// A copy sits beside the fixture, so the relative imports of its language module still reach scripts/graph.
const copyZz = () => { const dir = mkdtempSync(join(ZZ, '..', '.tmp-pack-')); cpSync(ZZ, dir, { recursive: true }); return dir; };
const edit = (root, rel, fn) => { const f = join(root, rel); writeFileSync(f, `${JSON.stringify(fn(JSON.parse(readFileSync(f, 'utf8'))), null, 2)}\n`); };
const files = (problems) => [...new Set(problems.map((p) => p.file))].sort();

test('the zz test pack passes pack-check', async () => {
  const { problems } = await checkPack({ repoRoot: ZZ, lang: 'zz', frequencyDir: FREQ });
  assert.deepEqual(problems, []);
});

test('the zz pack with each required file taken away fails, and the problem names that file', async () => {
  const required = packFiles({ lang: 'zz', native: 'en', code: '.' }).filter((f) => f.required);
  assert.ok(required.length >= 20, `only ${required.length} required files`);
  for (const f of required) {
    const dir = copyZz();
    try {
      rmSync(join(dir, f.path), { recursive: true });
      const { problems } = await checkPack({ repoRoot: dir, lang: 'zz', frequencyDir: FREQ });
      assert.ok(problems.some((p) => p.file === f.path && /missing/.test(p.message)), `${f.path} removed: ${JSON.stringify(problems.slice(0, 5))}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('a broken cross-reference fails and names the file that holds it', async () => {
  const G = 'curriculum-graph/languages/zz';
  const cases = [
    [`${G}/forms.json`, (x) => [...x, { id: 'zz:form:nobody.pl', of: 'zz:lex:nobody', cell: 'pl', surface: 'nobodyi' }], /zz:lex:nobody/],
    [`${G}/headwords.json`, (x) => x.map((h) => (h.lemma === 'kota' ? { ...h, paradigms: ['zz:cx:no-such-paradigm'] } : h)), /no-such-paradigm/],
    [`${G}/constructions.json`, (x) => x.map((c) => (c.id === 'zz:cx:neg.ne' ? { ...c, needs: ['zz:cx:no-such-need'] } : c)), /no-such-need/],
    [`${G}/method-roles.json`, (x) => ({ ...x, slotExact: { ...x.slotExact, 'no-such.pattern': ['N'] } }), /no-such\.pattern/],
    [`${G}/settings.json`, (x) => ({ ...x, sentenceForms: { ...x.sentenceForms, paradigms: ['zz:cx:no-such-tense'] } }), /no-such-tense/],
    [`${G}/baselines/book.json`, (x) => ({ ...x, moves: [...x.moves, { pattern: 'zz:cx:no-such-move', level: 'A1', unit: 1, quote: 'x' }] }), /no-such-move/],
    [`${G}/baselines/app.json`, (x) => ({ ...x, moves: x.moves.map((m, i) => (i ? m : { ...m, quote: '' })) }), /quote/],
    [`${G}/baselines/book.json`, (x) => ({ ...x, source: { ...x.source, url: '' } }), /url/],
    [`${G}/baselines/book.json`, (x) => ({ ...x, words: [{ id: 'zz:lex:nobody', level: 'A1', unit: 1, quote: 'nobody', at: 'unit 1' }] }), /zz:lex:nobody/],
    [`${G}/baselines/book.json`, (x) => ({ ...x, words: [{ id: 'zz:lex:akva', level: 'A1', unit: 1, quote: '', at: 'unit 1' }] }), /quote/],
    [`${G}/baselines/book.json`, (x) => ({ ...x, words: [{ id: 'zz:lex:akva', level: 'A1', unit: 99, quote: 'akva', at: 'unit 99' }] }), /outside/],
    [`${G}/warm-up.json`, (x) => [...x, { lemma: 'blorp', gloss: 'nothing', evidence: { source: 's', url: 'https://example.org' } }], /blorp/],
    [`${G}/names.json`, (x) => [...x, { id: 'zz:lex:ana', surface: 'Ana' }], /zz:lex:ana/],
    [`${G}/constructions.json`, (x) => x.map((c) => (c.id === 'zz:cx:nominal.jen' ? { ...c, examples: { ...c.examples, match: [...c.examples.match, 'Jen kota dormas.'] } } : c)), /verb/],
    [`${G}/constructions.json`, (x) => x.map((c) => (c.id === 'zz:cx:neg.ne' ? { ...c, examples: { ...c.examples, match: ['Mi dormas.'] } } : c)), /should match/],
    ['curriculum-graph/core/levels/zz-A1.json', (x) => ({ ...x, words: [...x.words, 'zz:lex:nobody'] }), /zz:lex:nobody/],
    [`${G}/frequency.json`, (x) => ({ ...x, sha256: 'abc' }), /sha256/],
    [`${G}/pack.json`, (x) => ({ ...x, files: { ...x.files, [`${G}/names.json`]: { ...x.files[`${G}/names.json`], status: 'final' } } }), /status/],
  ];
  for (const [rel, fn, want] of cases) {
    const dir = copyZz();
    try {
      edit(dir, rel, fn);
      const { problems } = await checkPack({ repoRoot: dir, lang: 'zz', frequencyDir: FREQ });
      assert.ok(problems.some((p) => p.file === rel && want.test(p.message)), `${rel} ${want}: got ${JSON.stringify(problems)}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('a pack module that imports outside scripts/graph, unlisted in pack.json, fails', async () => {
  const dir = copyZz();
  try {
    const f = join(dir, 'inflect.mjs');
    writeFileSync(f, `import { readFileSync } from 'node:fs';\nimport { x } from '../../../../plan/speed.mjs';\n${readFileSync(f, 'utf8')}`);
    const { problems } = await checkPack({ repoRoot: dir, lang: 'zz', frequencyDir: FREQ });
    assert.ok(problems.some((p) => p.file === 'inflect.mjs' && /imports .*speed\.mjs/.test(p.message)), JSON.stringify(problems));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a reviewed file that changed since its review drops out: pack-check names it', async () => {
  const dir = copyZz();
  try {
    const G = 'curriculum-graph/languages/zz';
    edit(dir, `${G}/pack.json`, (x) => ({ ...x, files: { ...x.files, [`${G}/names.json`]: { ...x.files[`${G}/names.json`], status: 'reviewed', review: 'reviews/zz/none.json', sha256: '0'.repeat(64) } } }));
    const { problems } = await checkPack({ repoRoot: dir, lang: 'zz', frequencyDir: FREQ });
    assert.ok(problems.some((p) => p.file === `${G}/pack.json` && /names\.json.*changed since its review/.test(p.message)), JSON.stringify(problems));
    assert.ok(problems.some((p) => p.file === `${G}/pack.json` && /reviews\/zz\/none\.json.*missing/.test(p.message)), JSON.stringify(problems));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the French pack passes pack-check', async () => {
  const { problems } = await checkPack({ repoRoot: R, lang: 'fr' });
  assert.deepEqual(problems, []);
});

test('the command: ok and exit 0 for a whole pack, the problems and exit 1 for a broken one, exit 2 for no pack', () => {
  const run = (args) => { try { return { code: 0, out: execFileSync(process.execPath, [CLI, ...args], { encoding: 'utf8', env: { ...process.env, LA_FREQUENCY_DIR: FREQ }, stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; } };
  const good = run(['zz', '--repo', ZZ]);
  assert.equal(good.code, 0, good.out);
  assert.match(good.out, /\nok\n$/);
  const dir = copyZz();
  try {
    rmSync(join(dir, 'curriculum-graph/languages/zz/warm-up.json'));
    const bad = run(['zz', '--repo', dir]);
    assert.equal(bad.code, 1, bad.out);
    assert.match(bad.out, /curriculum-graph\/languages\/zz\/warm-up\.json: missing/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  assert.equal(run(['qq', '--repo', ZZ]).code, 2);
  assert.equal(run(['zz2', '--repo', ZZ]).code, 2);
});
