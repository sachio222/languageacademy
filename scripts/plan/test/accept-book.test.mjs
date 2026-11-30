// The acceptance run for a language with no written course (design section 4.8), on the zz test pack: the reference
// is the pack's textbook order, costs come from the recipe time constants, two negative controls must fail (the book
// order fed in as the plan, and a seeded random order), and J is judged from the first unit where S is above zero.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const R = join(HERE, '..', '..', '..');
const ZZ = join(R, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
process.env.LA_FREQUENCY_DIR = join(ZZ, 'frequency');
const { runAccept } = await import('../accept/accept.mjs');
const { controlOrders } = await import('../accept/book.mjs');

const GOOD = JSON.parse(readFileSync(join(ZZ, 'content', 'zz', 'orders', 'unit2.json'), 'utf8'));
const accept = (order, N, args = []) => runAccept({ repoRoot: ZZ, lang: 'zz', order, orderFile: 'test.json', N, args });
const line = (r, re) => r.lines.find((l) => re.test(l)) ?? '';

test('a deliberately good order passes Units 1 and 2 against the textbook order', async () => {
  for (const N of [1, 2]) {
    const r = await accept(GOOD, N);
    assert.equal(r.ok, true, r.lines.join('\n'));
    assert.match(r.lines[0], new RegExp(`^ACCEPTANCE Unit ${N}: PASS .*reference: book order`));
    assert.match(line(r, /to the end of Unit/), /^ {2}pass {2}J over the first [\d.]+ h \(to the end of Unit \d\) beats the book order: \d+ vs \d+$/);
  }
});

test('the run names its reference, its costs and its inputs', async () => {
  const r = await accept(GOOD, 1);
  const text = r.lines.join('\n');
  assert.match(text, /costs: recipe time constants/);
  assert.match(text, /item set: core lists through A1/);
  assert.match(text, /repo commit: /);
  assert.match(text, /pack sha256: [0-9a-f]{64}/);
  assert.match(text, /frequency file: sha256 [0-9a-f]{64}, as pinned/);
});

test('negative control: the book order fed in as the plan fails', async () => {
  const { book } = await controlOrders({ repoRoot: ZZ, lang: 'zz', order: GOOD, N: 1 });
  const r = await accept(book, 1);
  assert.equal(r.ok, false, r.lines.join('\n'));
  assert.match(line(r, /to the end of Unit 1\)/), /^ {2}FAIL {2}J over/);
});

test('negative control: a seeded random order fails', async () => {
  const { random, seed } = await controlOrders({ repoRoot: ZZ, lang: 'zz', order: GOOD, N: 1 });
  assert.equal(typeof seed, 'number');
  const r = await accept(random, 1);
  assert.equal(r.ok, false, r.lines.join('\n'));
  assert.match(line(r, /to the end of Unit 1\)/), /^ {2}FAIL {2}J over/);
});

test('every run carries both controls, and a run whose controls fail reports them', async () => {
  const r = await accept(GOOD, 1);
  assert.match(line(r, /negative controls/), /^ {2}pass {2}negative controls fail: book order as the plan FAIL \(J \d+ vs \d+\); random order, seed \d+ FAIL \(J \d+ vs \d+\)$/);
});

test('a unit where every order still has S = 0 is judged by its other checks; J counts from the first unit with S above zero', async () => {
  // Unit 1 holds only the warm-up, which opens no sentence; Unit 2 is the rest of the good Unit 1, Unit 3 its Unit 2.
  // The order lists the same items as the good order, so every compared order is the same.
  const order = { ...GOOD, lessons: GOOD.lessons.map((l) => (l.unit === 1 && l.lesson === 1 ? l : l.unit === 1 ? { ...l, unit: 2, lesson: l.lesson - 1 } : { ...l, unit: 3 })) };
  const r1 = await accept(order, 1);
  assert.equal(r1.ok, true, r1.lines.join('\n'));
  assert.match(line(r1, /to the end of Unit 1\)/), /pass {2}J over the first [\d.]+ h \(to the end of Unit 1\): not judged, S is 0 in every order/);
  const r2 = await accept(order, 2);
  assert.match(line(r2, /to the end of Unit 2\)/), /beats the book order: \d+ vs \d+$/);
  assert.equal(r2.ok, true, r2.lines.join('\n'));
});

test('the first lesson may teach only warm-up words', async () => {
  const order = { ...GOOD, lessons: GOOD.lessons.map((l) => (l.unit === 1 && l.lesson === 1 ? { ...l, spellings: [...l.spellings, 'kota'] } : l)) };
  const r = await accept(order, 1);
  assert.equal(r.ok, false);
  assert.match(line(r, /warm-up/), /FAIL {2}the first lesson teaches only warm-up words: kota is not in warm-up\.json/);
});

test('the command: exit 0 on PASS, and exit 2 when pack-check finds a problem', () => {
  const cli = join(R, 'scripts', 'plan', 'accept', 'accept.mjs');
  const run = (repo) => { try { return { code: 0, out: execFileSync(process.execPath, [cli, 'zz', join(ZZ, 'content', 'zz', 'orders', 'unit2.json'), '1', '--repo', repo], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; } };
  const ok = run(ZZ);
  assert.equal(ok.code, 0, ok.out);
  assert.match(ok.out, /^ACCEPTANCE Unit 1: PASS/);
  const dir = mkdtempSync(join(ZZ, '..', '.tmp-accept-'));
  try {
    cpSync(ZZ, dir, { recursive: true });
    rmSync(join(dir, 'curriculum-graph', 'languages', 'zz', 'warm-up.json'));
    const bad = run(dir);
    assert.equal(bad.code, 2, bad.out);
    assert.match(bad.out, /pack-check/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('verify reruns the zz record and prints REPRODUCED, with the frequency folder given as a relative path', () => {
  const verify = join(R, 'scripts', 'plan', 'accept', 'verify.mjs');
  const out = execFileSync(process.execPath, [verify, 'zz', '--repo', ZZ], { cwd: R, encoding: 'utf8', env: { ...process.env, LA_FREQUENCY_DIR: 'scripts/graph/test/fixtures/lang-zz/frequency' }, stdio: ['ignore', 'pipe', 'pipe'] });
  assert.match(out, /REPRODUCED: all 2 runs match EXPECTED\.txt/);
});
