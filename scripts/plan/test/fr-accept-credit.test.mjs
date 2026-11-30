// fr: what the acceptance run credits to each order, on the recorded French orders and small changes to them, in this
// process (no file is written).
//   1. Today's course is credited only with what its written lessons teach. A word content/fr/course-plan.json adds to
//      a written module (`additions`) is not in that module, so today's order never teaches it in Units 1..N; it
//      teaches it where the run holds the plan's additions, at the start of Unit N+1 (rule "no bias in baselines").
//   2. A reading the order names (readingOf) takes the words of today's reading only when today's reading is written:
//      a planned reading's words belong to the plan's placeholder, not to the order's text.
//   3. A word an order lists that today's course never teaches is charged to and credited in the order's lesson, and
//      today's order teaches it at the start of Unit N+1, as a held word.
//   4. The audit's orphan forms match a spelled form by its headword: a listed homograph (the noun sens) does not hide
//      a form of another headword with the same spelling (sens of sentir).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAccept } from '../accept/accept.mjs';
import { runAudit } from '../accept/audit.mjs';
import { build } from '../accept/base.mjs';
import { skipWithoutFrequency } from './needs-frequency.mjs';

const NO_FR_FREQUENCY = skipWithoutFrequency('fr');

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const load = (f) => JSON.parse(readFileSync(join(REPO, 'content', 'fr', 'orders', f), 'utf8'));
const unitNo = (u) => Number(String(u).replace(/\D/g, ''));
const run = (order, N, args = []) => runAccept({ repoRoot: REPO, lang: 'fr', order, orderFile: 'order.json', N, args });
// the first lesson of an order that teaches id, or undefined
const firstWith = (list, id) => list.find((l) => l.order?.includes(id) || l.words?.includes(id));
const withUnit16 = (lessons) => { const o = load('unit15.json'); return { ...o, lessons: [...o.lessons, ...lessons] }; };

test('fr: today is not credited with a plan addition its written module lacks (repeter, Unit 1)', { skip: NO_FR_FREQUENCY }, async () => {
  const { ours, plan } = await build({ repoRoot: REPO, lang: 'fr' });
  const conn = ours.find((m) => m.key === '2024-01-08-connectors');
  assert.equal(unitNo(conn.unit), 1);
  assert.ok(plan.additions['2024-01-08-connectors'].some((x) => x.id === 'fr:lex:repeter'), 'repeter is a plan addition to the connectors module');
  const text = readFileSync(join(REPO, 'content', 'fr', 'modules', '2024-01-08-connectors.json'), 'utf8');
  assert.ok(!/r[ée]p[èée]t/i.test(text), 'the written module holds no form of repeter');
  const { orders } = await run(load('unit15.json'), 15);
  const placed = firstWith(orders.plan, 'fr:lex:repeter');
  assert.ok(placed && unitNo(placed.unit) <= 15, 'the order places repeter in its Units 1 to 15');
  const today = firstWith(orders.today, 'fr:lex:repeter');
  assert.ok(today, 'today still teaches repeter somewhere (same items)');
  assert.equal(unitNo(today.unit), 16, `today teaches repeter at ${today.key} (${today.unit}); expected the held block at the start of Unit 16`);
});

test('fr: no plan addition to a written module of Units 1..N is taught in today\'s Units 1..N', { skip: NO_FR_FREQUENCY }, async () => {
  const { ours, plan } = await build({ repoRoot: REPO, lang: 'fr' });
  const N = 15;
  const early = new Set(ours.filter((m) => unitNo(m.unit) <= N).map((m) => m.key));
  const adds = Object.entries(plan.additions).filter(([k]) => early.has(k)).flatMap(([, xs]) => xs.map((x) => x.id));
  const { orders } = await run(load('unit15.json'), N);
  const wrong = adds.filter((id) => { const l = firstWith(orders.today, id); return l && unitNo(l.unit) <= N; });
  assert.deepEqual(wrong, []);
});

test('fr: a planned reading of today\'s course gives the order\'s reading none of its placeholder words', { skip: NO_FR_FREQUENCY }, async () => {
  const order = withUnit16([{ unit: 16, lesson: 1, title: 'Reading 16', extra: true, spellings: '', patterns: [], readingOf: 'unit16-reading' }]);
  const { orders } = await run(order, 16);
  const r16 = orders.plan.find((l) => l.key === 'o-16.1');
  assert.ok(r16, 'the order has its Reading 16');
  assert.ok(!r16.words.includes('fr:lex:court'), 'court is a word of the planned placeholder reading, not of the order\'s Reading 16');
  assert.ok(!r16.words.includes('fr:lex:saison'));
  // a written reading still gives its words: Reading 15 is today's written unit15-reading
  const r15 = orders.plan.find((l) => l.key === 'o-15.16');
  assert.ok(r15.words.includes('fr:lex:ile'), 'Reading 15, written, still teaches the words of its table that no lesson places (ile)');
});

test('fr: a word an order lists that today never teaches is charged and credited (importe, importer)', { skip: NO_FR_FREQUENCY }, async () => {
  const order = withUnit16([{ unit: 16, lesson: 1, title: 'What to wear', spellings: 'jupe, importe (*n\'importe quoi*)', patterns: [] }]);
  const { orders, lines } = await run(order, 16, ['--lessons']);
  const l16 = orders.plan.find((l) => l.key === 'o-16.1');
  assert.ok(l16.words.includes('fr:lex:importer'), 'the lesson that lists importe teaches importer');
  const row = lines.find((x) => x.startsWith('lesson\t16.1\t'));
  assert.match(row, /\tW 2\t/, `16.1 is charged both words: ${row}`);
  const today = firstWith(orders.today, 'fr:lex:importer');
  assert.ok(today, 'today\'s order holds importer (same items)');
  assert.equal(unitNo(today.unit), 17, `today teaches importer at ${today.key}; expected the held block at the start of Unit 17`);
});

test('fr: a listed homograph does not hide an orphan form of another headword in the audit (sens, sentir)', { skip: NO_FR_FREQUENCY }, async () => {
  const order = withUnit16([{ unit: 16, lesson: 1, title: 'The village', spellings: 'sens', patterns: [] }]);
  const out = (await runAudit({ repoRoot: REPO, lang: 'fr', order, orderFile: 'order.json', N: 16 })).join('\n');
  const line = out.split('\n').find((l) => /^ {2}.sentir \(order/.test(l));
  assert.ok(line, 'sentir\'s forms spelled sens are still orphans: the lesson lists the noun sens');
  assert.match(line, /sens prs\.1sg/);
});

test('fr: a spelling read as two headwords is charged as one form (auquel, duquel), and both headwords are taught', { skip: NO_FR_FREQUENCY }, async () => {
  const order = withUnit16([{ unit: 16, lesson: 1, title: 'Around the house', spellings: 'auquel, duquel, desquelles', patterns: [] }]);
  const { orders, lines } = await run(order, 16, ['--lessons']);
  const l16 = orders.plan.find((l) => l.key === 'o-16.1');
  for (const s of ['auquel', 'duquel', 'desquelles']) {
    const keys = l16.fk.filter((k) => k.endsWith(`|${s}`));
    assert.equal(keys.length, 1, `${s} is one spelling a learner meets: charged ${keys.length} times (${keys.join(', ')})`);
  }
  const known = new Set(orders.plan.slice(0, orders.plan.indexOf(l16) + 1).flatMap((l) => l.words));
  const { U } = await build({ repoRoot: REPO, lang: 'fr' });
  for (const w of ['fr:lex:a.preposition', 'fr:lex:de', 'fr:lex:lequel']) assert.ok(known.has(w) || U.free.has(w), `${w} is known by the end of 16.1`);
  assert.match(lines.find((x) => x.startsWith('lesson\t16.1\t')), /\tF 3\t/);
});
