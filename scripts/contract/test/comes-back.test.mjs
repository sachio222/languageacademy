// comes-back: does each spelling a unit teaches come back, in any form, within the next three units? The count is
// the reuse report's (scripts/plan/accept/reuse.mjs), made here as data. The last test compares the two on the French
// plan when the planning notes and the frequency file are on this machine.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { countReuse } from '../comes-back.mjs';
import { lightContext } from '../context.mjs';
import { checkUnit, makePlan } from '../planned.mjs';
import { REPO_ROOT, readRows } from '../rows.mjs';

const ZZ_ROOT = join(REPO_ROOT, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
const zz = await lightContext({ repoRoot: ZZ_ROOT, lang: 'zz' });
const L = (unit, lesson, title, spellings, more = {}) => ({ unit, lesson, title, extra: false, spellings, patterns: [], ...more });

const ORDER = { lessons: [
  L(1, 1, 'Eat', 'mi, mangi, pano, kota', { patterns: ['zz:cx:verb.present'] }),
  L(2, 1, 'Drink', 'drinki, akva (*la akva*)'),
  L(3, 1, 'House', 'domo'),
  L(4, 1, 'Book', 'libro'),
  L(5, 1, 'Dog', 'hundo'),
] };
const TEXTS = [
  { unit: 2, lesson: 1, text: 'Mi mangas.' },   // mi and a form of mangi, one unit later
  { unit: 4, lesson: 1, text: 'La pano.' },     // pano, three units later
  { unit: 5, lesson: 1, text: 'La kota drinkas.' }, // kota, four units later: outside Unit 1's window
];

test('a spelling is back when it is used, in any form, in one of the next three units', () => {
  const r = countReuse({ ctx: zz, order: ORDER, texts: TEXTS });
  const one = r.get(1);
  assert.equal(one.taught, 4);
  assert.deepEqual(one.notBack.map((w) => w.text), ['kota']);
  assert.equal(one.cut, false);
  assert.equal(one.window, 'Units 2 to 4');
});

test('a phrase listed beside a later spelling counts as a use, as in the reuse report', () => {
  const order = { lessons: [...ORDER.lessons.slice(0, 2), L(3, 1, 'House', 'domo, la (*la pano*)'), ...ORDER.lessons.slice(3)] };
  const r = countReuse({ ctx: zz, order, texts: [] });
  assert.ok(!r.get(1).notBack.some((w) => w.text === 'pano'));
});

// comes-back is reported: the share of a unit's spellings back within three units, with the words that are not

test('comes-back is the share of the unit\'s spellings that are back, never a failure, and names the words that are not', () => {
  const plan = makePlan({ ctx: zz, order: ORDER });
  const row = checkUnit(plan, 1, { comesBack: countReuse({ ctx: zz, order: ORDER, texts: TEXTS }) })['comes-back'];
  assert.equal(row.status, null);
  assert.equal(row.level, 'reported');
  assert.equal(row.met, false);
  assert.equal(row.value, '3 of 4 (75%)');
  assert.equal(row.data.share, 0.75);
  assert.match(row.evidence, /3 of 4 spellings \(75%\) are back/);
  assert.match(row.evidence, /kota \(Lesson 1\)/);
});

test('a unit whose every spelling is back has a share of 100%', () => {
  const texts = [...TEXTS, { unit: 3, lesson: 1, text: 'La kota.' }];
  const plan = makePlan({ ctx: zz, order: ORDER });
  const row = checkUnit(plan, 1, { comesBack: countReuse({ ctx: zz, order: ORDER, texts }) })['comes-back'];
  assert.equal(row.met, true);
  assert.equal(row.value, '4 of 4 (100%)');
});

test('for a unit whose three-unit window the plan cuts short, the share is the share so far, and says so', () => {
  const plan = makePlan({ ctx: zz, order: ORDER });
  const count = countReuse({ ctx: zz, order: ORDER, texts: TEXTS });
  assert.equal(count.get(3).cut, true);
  const row = checkUnit(plan, 3, { comesBack: count })['comes-back'];
  assert.equal(row.status, null);
  assert.equal(row.met, null, 'the window is not closed, so the share can still rise');
  assert.match(row.value, /so far$/);
  assert.match(row.evidence, /domo/);
  assert.match(row.evidence, /stops before the three-unit window closes/);
});

test('comes-back in a unit whose lessons are all locked is the same number, with nothing marked locked', () => {
  const plan = makePlan({ ctx: { ...zz, lockedUnits: [1] }, order: ORDER });
  const row = checkUnit(plan, 1, { comesBack: countReuse({ ctx: zz, order: ORDER, texts: TEXTS }) })['comes-back'];
  assert.equal(row.status, null);
  assert.equal(row.locked, undefined);
});

test('comes-back blocks again when the row list says so: the level is data', () => {
  const rows = readRows().map((r) => (r.name === 'comes-back' ? { ...r, level: 'blocks' } : r));
  const count = countReuse({ ctx: zz, order: ORDER, texts: TEXTS });
  const row = checkUnit(makePlan({ ctx: zz, order: ORDER, rows }), 1, { comesBack: count })['comes-back'];
  assert.equal(row.status, 'FAILED');
  const locked = checkUnit(makePlan({ ctx: { ...zz, lockedUnits: [1] }, order: ORDER, rows }), 1, { comesBack: count })['comes-back'];
  assert.equal(locked.locked, true);
});

// ---- the same numbers as the reuse report, on the French plan
const { sources, vaultDir } = await import('../adapters/fr.mjs');
const frequency = join(process.env.LA_FREQUENCY_DIR ?? join(process.env.HOME ?? '', '.languageacademy', 'frequency'), 'fr.tsv');
const skip = (!existsSync(vaultDir(REPO_ROOT)) && 'the planning notes are not on this machine') || (!existsSync(frequency) && 'the French frequency file is not on this machine');

test('on the French plan, given the reuse report\'s own texts, the count is the reuse report\'s', { skip }, async () => {
  const { courseContext } = await import('../context.mjs');
  const { runReuse } = await import('../../plan/accept/reuse.mjs');
  const { parseWriteup } = await import('../adapters/fr.mjs');
  const s = sources({ repoRoot: REPO_ROOT });
  const unitPlans = join(vaultDir(REPO_ROOT), 'projects', 'product', 'curriculum', 'research', 'course-plan', 'unit-plans');
  const writeups = ['units-1-12.md', 'units-13-on.md'].map((f) => join(unitPlans, f));
  const orders = join(unitPlans, 'accept');
  const lines = await runReuse({ repoRoot: REPO_ROOT, lang: 'fr', last: s.plannedThrough, orders, writeups });
  const theirs = new Map(lines.map((l) => /^Unit (\d+) \| (\d+) \| \d+ \(\S+\), (\d+) /.exec(l)).filter(Boolean).map((m) => [Number(m[1]), { taught: Number(m[2]), any: Number(m[3]) }]));
  const ctx = await courseContext({ repoRoot: REPO_ROOT, lang: 'fr' });
  const texts = writeups.flatMap((f) => parseWriteup(readFileSync(f, 'utf8')).mentions);
  const ours = countReuse({ ctx, order: JSON.parse(readFileSync(s.orderFile(), 'utf8')), texts });
  assert.equal(theirs.size, s.plannedThrough);
  for (const [unit, t] of theirs) assert.deepEqual({ taught: ours.get(unit).taught, any: ours.get(unit).taught - ours.get(unit).notBack.length }, t, `Unit ${unit}`);
});
