// The command and its output: one proof table for each unit, the same results as JSON, a summary line, and the exit
// code. Run on the made-up test language zz, into a temporary folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { main } from '../cli.mjs';
import { lightContext } from '../context.mjs';
import { blockingFailures, checkPlan, exitCode, renderSummary, renderUnit, summaryLine } from '../report.mjs';
import { REPO_ROOT, pageRows, readRows } from '../rows.mjs';

const ZZ_ROOT = join(REPO_ROOT, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
const zz = await lightContext({ repoRoot: ZZ_ROOT, lang: 'zz' });
const VERSION = pageRows(readFileSync(join(REPO_ROOT, 'docs', 'contracts', 'lesson.md'), 'utf8')).version;
const L = (unit, lesson, title, spellings, patterns = [], more = {}) => ({ unit, lesson, title, extra: false, spellings, patterns, ...more });

// a plan in which nothing a script checks fails: each lesson has its note and its examples, and each word is used
const GOOD = { lessons: [
  L(1, 1, 'I eat', ['mi', 'vi', 'mangi'], ['zz:cx:verb.present'], { note: 'The first verb, with the two people who talk.', examples: ['Mi mangas.', 'Vi mangas.'] }),
  L(1, 2, 'Bread', ['la', 'pano'], [], { note: 'What you eat follows the verb.', examples: ['Mi mangas la pano.'] }),
] };
// the same plan with a lesson that has no example and no note
const BAD = { lessons: [...GOOD.lessons, L(1, 3, 'Water', ['akva'])] };

test('a plan with no failing row that blocks exits 0, and its summary says how many rows are unknown', () => {
  const results = checkPlan({ ctx: zz, order: GOOD, units: [1] });
  assert.equal(exitCode(results), 0);
  const line = summaryLine(results);
  assert.match(line, /2 teaching lessons/);
  assert.match(line, /\d+ UNKNOWN \(8 need a reviewer\)/, 'purpose, everyday, place and same-day of each lesson');
  assert.match(line, /\d+ reported as numbers/);
  assert.equal(results.counts.needsReviewer, 8);
  assert.equal(results.counts.blocking, 0);
});

test('a failing row that blocks exits 1, and only rows at level blocks are counted', () => {
  const results = checkPlan({ ctx: zz, order: BAD, units: [1] });
  assert.equal(exitCode(results), 1);
  assert.equal(results.counts.blocking, 1, 'examples of the third lesson; its missing note (reason) is reported');
  assert.equal(results.counts.FAILED, 1);
  assert.deepEqual(blockingFailures(results).map((f) => [f.lesson, f.row]), [['Unit 1, Lesson 3 (Water)', 'examples']]);
});

test('the same failure in a locked unit is "locked: reported" and exits 0', () => {
  const results = checkPlan({ ctx: { ...zz, lockedUnits: [1] }, order: BAD, units: [1] });
  assert.equal(exitCode(results), 0);
  assert.equal(results.counts.blocking, 0);
  assert.equal(results.counts.lockedReported, 1);
  assert.match(renderUnit(results, 1), /FAILED, locked: reported/);
  assert.deepEqual(blockingFailures(results), []);
});

test('a reported row whose promise is not kept is not a failure and does not change the exit code', () => {
  const order = { lessons: [GOOD.lessons[0], { ...GOOD.lessons[1], spellings: ['la', 'pano', 'kota'] }] };
  const results = checkPlan({ ctx: zz, order, units: [1] });
  const row = results.units[0].lessons[1].rows['words-in-examples'];
  assert.deepEqual([row.status, row.met, row.value], [null, false, '2 of 3']);
  assert.equal(results.counts.FAILED, 0);
  assert.equal(exitCode(results), 0);
});

test('the exit code follows the row list: a plan that fails only a row moved to reported exits 0', () => {
  const moved = (level) => readRows().map((r) => (r.name === 'examples' ? { ...r, level } : r));
  assert.equal(exitCode(checkPlan({ ctx: zz, order: BAD, units: [1], rows: moved('reported') })), 0);
  assert.equal(exitCode(checkPlan({ ctx: zz, order: BAD, units: [1], rows: moved('judged') })), 0);
  const strict = readRows().map((r) => (r.name === 'reason' ? { ...r, level: 'blocks' } : r));
  assert.equal(checkPlan({ ctx: zz, order: BAD, units: [1], rows: strict }).counts.blocking, 2, 'examples, and reason once the list says it blocks');
});

test('a judged row never changes the exit code, in a plan where every lesson needs a reviewer', () => {
  const results = checkPlan({ ctx: zz, order: GOOD, units: [1] });
  const judged = results.units[0].lessons.flatMap((l) => Object.values(l.rows)).filter((r) => r.level === 'judged');
  assert.equal(judged.length, 8);
  assert.ok(judged.every((r) => r.status === 'UNKNOWN'));
  assert.equal(exitCode(results), 0);
});

test('the proof table has the version line of the contract page, the unit-level numbers and a count of proven rows', () => {
  const md = renderUnit(checkPlan({ ctx: zz, order: BAD, units: [1] }), 1);
  assert.ok(md.includes(VERSION));
  assert.match(md, /forms-in-a-row/);
  assert.match(md, /comes-back/);
  assert.match(md, /\d+ rows? PROVEN/);
});

test('the proof table has one line for each row that blocks and is not proven, and names the lesson in full', () => {
  const results = checkPlan({ ctx: zz, order: BAD, units: [1] });
  const md = renderUnit(results, 1);
  assert.match(md, /\| Unit 1, Lesson 3 \(Water\) \| `examples` \| FAILED, blocks \|/);
  const section = md.split('## Rows that block')[1].split('\n## ')[0];
  const notProven = results.units[0].lessons.flatMap((l) => Object.values(l.rows)).filter((r) => r.level === 'blocks' && r.status !== 'PROVEN').length;
  assert.equal(section.split('\n').filter((l) => /^\| Unit 1, Lesson \d+ \(.*\) \| `/.test(l)).length, notProven);
  assert.doesNotMatch(md, /\| `once` \| PROVEN/);
});

test('the proof table prints "needs a reviewer" for each judged row of each lesson, with what the script counted', () => {
  const md = renderUnit(checkPlan({ ctx: zz, order: GOOD, units: [1] }), 1);
  const section = md.split('## Needs a reviewer')[1].split('\n## ')[0];
  assert.match(section, /\| Lesson \| `purpose` \| `everyday` \| `same-day` \| `place` \|/);
  assert.match(section, /\| Unit 1, Lesson 1 \(I eat\) \| needs a reviewer \| needs a reviewer \| needs a reviewer: 2 of 2 \| needs a reviewer \|/);
});

test('the proof table gives each reported row as a number for each lesson, and lists the promises not kept', () => {
  const md = renderUnit(checkPlan({ ctx: zz, order: BAD, units: [1] }), 1);
  const section = md.split('## Reported')[1].split('\n## ')[0];
  assert.match(section, /\| Lesson \| `verbs` \| `whole-sets` \| `reason` \| `words-in-examples` \|/);
  assert.match(section, /\| Unit 1, Lesson 3 \(Water\) \| 0 \| .* \| not recorded \| 0 of 1 \|/);
  assert.match(section, /\| Unit 1, Lesson 3 \(Water\) \| `reason` \| no note/);
  assert.doesNotMatch(section, /FAILED/);
});

test('the proof table lists the "as written" rows as not checked on a plan', () => {
  const md = renderUnit(checkPlan({ ctx: zz, order: GOOD, units: [1] }), 1);
  assert.match(md, /`card-order` \| reported \| UNKNOWN \| .*not built/);
  assert.match(md, /`words-in-cards` \| reported \| UNKNOWN \|/);
  assert.match(md, /`natural` \| judged \| needs a reviewer \|/);
});

test('with the sources of a language missing, the rows that need them are unknown and say why, never failed', () => {
  const results = checkPlan({ ctx: zz, order: { lessons: [L(1, 1, 'I eat', ['mi', 'mangi'], ['zz:cx:verb.present'])] }, units: [1], sources: { available: false, why: 'the planning notes are not on this machine' } });
  const rows = results.units[0].lessons[0].rows;
  for (const row of ['examples', 'reason', 'leans-on', 'forms', 'words-in-examples']) {
    assert.equal(rows[row].status, 'UNKNOWN', row);
  }
  assert.match(rows.examples.evidence, /not on this machine/);
  assert.equal(results.units[0].rows['comes-back'].status, 'UNKNOWN');
});

test('the command writes a Markdown table and a JSON file for each unit, prints the summary and returns the exit code', async () => {
  const out = mkdtempSync(join(tmpdir(), 'contract-out-'));
  const order = join(out, 'order.json');
  writeFileSync(order, JSON.stringify(BAD));
  const printed = [];
  const code = await main(['zz', 'lesson', 'all', '--repo', ZZ_ROOT, '--order', order, '--out', out], { print: (s) => printed.push(s) });
  assert.equal(code, 1);
  assert.ok(existsSync(join(out, 'zz', 'unit1.md')));
  const json = JSON.parse(readFileSync(join(out, 'zz', 'unit1.json'), 'utf8'));
  assert.equal(json.unit, 1);
  assert.equal(json.lessons.length, 3);
  assert.equal(json.lessons[2].rows.examples.status, 'FAILED');
  assert.equal(json.contract.version, VERSION);
  assert.match(printed.join('\n'), /UNKNOWN/);
  assert.match(printed.join('\n'), /unit1\.md/);
  assert.match(printed.join('\n'), /Blocking failures \(1\):\n {2}Unit 1, Lesson 3 \(Water\), `examples`: no example sentence/);
});

test('the summary of a plan lists every blocking failure with its lesson, its row and what failed, and no reported row', () => {
  const two = { lessons: [...BAD.lessons, L(2, 1, 'House', ['domo'], [], { note: 'A place.', examples: ['La domo.'] })] };
  const md = renderSummary(checkPlan({ ctx: zz, order: two, units: [1, 2] }));
  const section = md.split('## Blocking failures (1)')[1].split('\n## ')[0];
  assert.match(section, /\| Unit 1, Lesson 3 \(Water\) \| `examples` \| no example sentence is recorded for this lesson \|/);
  assert.doesNotMatch(section, /reason/);
  assert.match(md, /\| `reason` \| reported \|/);
  assert.match(md, /\| `purpose` \| judged \|/);
});

test('the command reads the pack\'s own latest order file when none is given, and checks one unit when asked', async () => {
  const out = mkdtempSync(join(tmpdir(), 'contract-out-'));
  const code = await main(['zz', 'lesson', '2', '--repo', ZZ_ROOT, '--out', out], { print: () => {} });
  assert.ok(code === 0 || code === 1);
  assert.ok(existsSync(join(out, 'zz', 'unit2.json')));
  assert.ok(!existsSync(join(out, 'zz', 'unit1.json')));
  assert.ok(!existsSync(join(out, 'zz', 'summary.md')), 'a run on one unit leaves the summary of the whole plan as it is');
});

test('a wrong call prints how to call it and returns 2', async () => {
  const printed = [];
  assert.equal(await main(['zz'], { print: (s) => printed.push(s) }), 2);
  assert.equal(await main(['zz', 'module', 'all'], { print: (s) => printed.push(s) }), 2);
  assert.equal(await main(['zz', 'lesson', '99', '--repo', ZZ_ROOT, '--out', mkdtempSync(join(tmpdir(), 'contract-out-'))], { print: (s) => printed.push(s) }), 2);
  assert.match(printed.join('\n'), /contract:check <lang> lesson <unit number \| all>/);
});
