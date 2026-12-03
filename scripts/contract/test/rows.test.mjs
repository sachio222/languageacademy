// The contract page (docs/contracts/lesson.md, section 3) and the row list the checker reads (lesson.rows.json) name
// the same rows at the same levels, so the page and the tool cannot drift apart. A row's level (blocks, judged,
// reported) is data: atLevel turns what a check found into the row's result at that level.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHECKS, LEVELS, PAGE, STAGES, atLevel, pageRows, readRows } from '../rows.mjs';

const page = pageRows(readFileSync(PAGE, 'utf8'));
const rows = readRows();

test('the page and lesson.rows.json name the same rows', () => {
  const onPage = [...page.planned, ...page.written].sort();
  const inFile = rows.map((r) => r.name).sort();
  assert.deepEqual(inFile, onPage);
});

test('a row sits in the table of its stage', () => {
  for (const r of rows) {
    const table = r.stage === 'written' ? page.written : page.planned;
    assert.ok(table.includes(r.name), `${r.name} (${r.stage}) is not in the page's "${r.stage === 'written' ? 'As written' : 'As planned'}" table`);
  }
});

test('no row is named twice, and every row has a stage, a level and a way it is checked', () => {
  assert.equal(new Set(rows.map((r) => r.name)).size, rows.length);
  for (const r of rows) {
    assert.ok(STAGES.includes(r.stage), `${r.name}: stage ${r.stage}`);
    assert.ok(LEVELS.includes(r.level), `${r.name}: level ${r.level}`);
    assert.ok(CHECKS.includes(r.check), `${r.name}: check ${r.check}`);
    assert.equal(r.effect, undefined, `${r.name}: the level replaces the old "effect" field`);
  }
});

test('the level of each row is the first word of the page\'s "If it fails" cell', () => {
  for (const r of rows) assert.equal(r.level, page.levels[r.name], `${r.name}: the file says ${r.level}, the page says ${page.levels[r.name]}`);
});

test('the page reader finds the rows of a table by their names in backticks, and each row\'s level in its last cell', () => {
  const md = [
    'Draft 9, 2030-01-01. Not agreed.', '### As planned', '| Row | Promise | Checked by | If it fails |', '|---|---|---|---|',
    '| `size` | small | script | blocks; in a locked lesson, reported |', '| `comes-back` *(unit level)* | back | script | reported |', '| `purpose` | one thing | reviewer | judged |',
    '### As written', '| Row | Promise | Checked by | If it fails |', '|---|---|---|---|', '| `format` | valid | script | blocks |', '## 4. Contracts', '| `not-a-row` | x | y | blocks |',
  ].join('\n');
  assert.deepEqual(pageRows(md), {
    planned: ['size', 'comes-back', 'purpose'], written: ['format'], version: 'Draft 9, 2030-01-01. Not agreed.',
    levels: { size: 'blocks', 'comes-back': 'reported', purpose: 'judged', format: 'blocks' },
  });
});

test('the page gives its version line', () => {
  assert.match(page.version, /^Draft \d+, \d{4}-\d{2}-\d{2}\./);
});

// ---- what a check found, at the row's level

const FAIL = { status: 'FAILED', evidence: 'two words are missing', data: { n: 2 } };
const PASS = { status: 'PROVEN', evidence: 'every word is there' };

test('a row that blocks keeps what the check found, and a failure in a locked lesson is marked locked', () => {
  const row = { name: 'x', level: 'blocks' };
  assert.deepEqual(atLevel(row, FAIL), { status: 'FAILED', level: 'blocks', evidence: 'two words are missing', data: { n: 2 } });
  assert.equal(atLevel(row, FAIL, { locked: true }).locked, true);
  assert.equal(atLevel(row, PASS, { locked: true }).locked, undefined);
  assert.equal(atLevel(row, PASS).status, 'PROVEN');
});

test('a judged row is never failed or proven by the script: it needs a reviewer, and keeps what the script counted', () => {
  const row = { name: 'x', level: 'judged', settledBy: 'a reviewer, then a native-speaker reader' };
  for (const found of [FAIL, PASS, { status: 'UNKNOWN', evidence: 'nothing to read' }]) {
    const r = atLevel(row, found, { locked: true });
    assert.equal(r.status, 'UNKNOWN');
    assert.equal(r.level, 'judged');
    assert.match(r.evidence, /^needs a reviewer\. /);
    assert.ok(r.evidence.endsWith(found.evidence));
    assert.equal(r.settledBy, 'a reviewer, then a native-speaker reader');
    assert.equal(r.locked, undefined);
  }
});

test('a reported row is a number with no pass or fail; it says whether the promise was met', () => {
  const row = { name: 'x', level: 'reported' };
  const missed = atLevel(row, { ...FAIL, value: '1 of 3' }, { locked: true });
  assert.equal(missed.status, null);
  assert.equal(missed.met, false);
  assert.equal(missed.value, '1 of 3');
  assert.equal(missed.locked, undefined);
  assert.equal(atLevel(row, PASS).met, true);
  assert.equal(atLevel(row, { status: null, evidence: '12 new forms' }).met, null);
});

test('a reported row is UNKNOWN only when nothing could be counted', () => {
  const row = { name: 'x', level: 'reported' };
  assert.equal(atLevel(row, { status: 'UNKNOWN', evidence: 'the notes are not on this machine' }).status, 'UNKNOWN');
  const soFar = atLevel(row, { status: 'UNKNOWN', counted: true, evidence: '4 of 5 so far' });
  assert.equal(soFar.status, null);
  assert.equal(soFar.met, null);
});

test('a row with a level the checker does not know is refused', () => {
  assert.throws(() => atLevel({ name: 'x', level: 'optional' }, PASS), /level/);
});
