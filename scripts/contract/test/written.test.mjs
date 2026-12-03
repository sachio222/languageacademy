// The two "as written" rows this version checks, on small modules written for the test (fixtures/). They are in the
// made-up test language zz and in the module format of scripts/content/schema/module.mjs. No module of a real course
// is read here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateModule } from '../../content/schema/module.mjs';
import { lightContext } from '../context.mjs';
import { REPO_ROOT, readRows } from '../rows.mjs';
import { checkWritten, everyVerbConjugated, moduleSentences, wordsInCards } from '../written.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const fixture = (name) => JSON.parse(readFileSync(join(HERE, 'fixtures', name), 'utf8'));
const zz = await lightContext({ repoRoot: join(REPO_ROOT, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz'), lang: 'zz' });
const TWO = fixture('three-verbs-two-conjugated.json');
const ALL = fixture('three-verbs-all-conjugated.json');
const PLANNED = ['mangi', 'drinki', 'vidi', 'pano', 'lakto'];

test('the fixture modules are in the module format', () => {
  assert.deepEqual(validateModule(TWO), []);
  assert.deepEqual(validateModule(ALL), []);
});

test('a module gives its card examples and its exercise answers in the taught language, with gaps filled', () => {
  const s = moduleSentences(TWO);
  assert.deepEqual(s.cards, ['Mi mangas la pano.', 'Vi drinkas.']);
  assert.deepEqual(s.answers, ['mi mangas', 'Vi drinkas la akva.', 'vidi']);
});

test('every-verb-conjugated: a lesson of three regular verbs whose exercises conjugate two fails, and names the third', () => {
  const r = everyVerbConjugated({ ctx: zz, module: TWO, spellings: PLANNED });
  assert.equal(r.status, 'FAILED');
  assert.equal(r.level, 'blocks');
  assert.deepEqual(r.data.notConjugated, ['vidi']);
  assert.match(r.evidence, /vidi/);
});

test('every-verb-conjugated: an infinitive as an answer, or a form shown to be read, is not a conjugation', () => {
  const r = everyVerbConjugated({ ctx: zz, module: TWO, spellings: PLANNED });
  assert.deepEqual(r.data.conjugated, ['mangi', 'drinki']);
});

test('every-verb-conjugated passes when each verb has a form in an exercise answer', () => {
  const r = everyVerbConjugated({ ctx: zz, module: ALL, spellings: PLANNED });
  assert.equal(r.status, 'PROVEN');
  assert.match(r.evidence, /3 regular verbs/);
});

test('every-verb-conjugated asks nothing of a lesson with fewer than two regular verbs', () => {
  const r = everyVerbConjugated({ ctx: zz, module: ALL, spellings: ['mangi', 'pano'] });
  assert.equal(r.status, 'PROVEN');
  assert.match(r.evidence, /fewer than two regular verbs/);
});

test('words-in-cards: a taught word in no card example and no exercise answer is reported as a share, and is named', () => {
  const r = wordsInCards({ ctx: zz, module: TWO, spellings: PLANNED });
  assert.equal(r.status, null);
  assert.equal(r.level, 'reported');
  assert.equal(r.met, false);
  assert.equal(r.value, '4 of 5');
  assert.deepEqual(r.data.uncovered, ['lakto']);
  assert.match(r.evidence, /4 of 5 taught words \(80%\)/);
  assert.match(r.evidence, /lakto/);
});

test('words-in-cards: one sentence covers several words, and a verb is covered by its form', () => {
  const r = wordsInCards({ ctx: zz, module: ALL, spellings: PLANNED });
  assert.equal(r.met, true);
  assert.equal(r.value, '5 of 5');
});

test('an "as written" row changes level by the row list: words-in-cards fails when the list says it blocks', () => {
  const rows = readRows().map((r) => (r.name === 'words-in-cards' ? { ...r, level: 'blocks' } : r));
  assert.equal(wordsInCards({ ctx: zz, module: TWO, spellings: PLANNED, rows }).status, 'FAILED');
  assert.equal(checkWritten({ ctx: zz, module: TWO, spellings: PLANNED, rows })['words-in-cards'].status, 'FAILED');
});

test('words-in-cards: an entry listed with a phrase needs the word or the phrase in the lesson itself', () => {
  const spellings = 'mangi, drinki, vidi, pano, lakto (*la lakto*), domo (*la domo*)';
  assert.deepEqual(wordsInCards({ ctx: zz, module: ALL, spellings }).data.uncovered, ['domo']);
});

test('without the planned spellings the row reads the module\'s own vocabulary', () => {
  assert.deepEqual(wordsInCards({ ctx: zz, module: TWO }).data.uncovered, ['lakto']);
});

test('every other "as written" row is UNKNOWN and says it is not built, or names the reader who settles it', () => {
  const rows = checkWritten({ ctx: zz, module: TWO, spellings: PLANNED });
  const written = readRows().filter((r) => r.stage === 'written');
  assert.deepEqual(Object.keys(rows).sort(), written.map((r) => r.name).sort());
  for (const row of written) {
    assert.equal(rows[row.name].level, row.level, row.name);
    if (row.check === 'script') { assert.notEqual(rows[row.name].status, 'UNKNOWN', row.name); continue; }
    assert.equal(rows[row.name].status, 'UNKNOWN', row.name);
    assert.match(rows[row.name].evidence, row.check === 'not built' ? /not built/ : /native/, row.name);
  }
  assert.match(rows.natural.evidence, /^needs a reviewer\. /);
});
