// A headword's ID key folds its lemma with the language's own fold (scripts/graph/<lang>/language.mjs), so a letter a
// language keeps apart stays apart in its IDs. Norwegian keeps æ, ø and å: skål (a toast) and skal (shall) get two
// IDs, and på is nb:lex:på, not nb:lex:pa. French and the test language zz fold as before, so none of their IDs move.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fold as sharedFold } from '../fold.mjs';
import { idOf, keyOf, langDir, readLanguage } from '../add-words.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const oldKey = (lemma) => sharedFold(lemma).replace(/[\s']+/g, '-');

test('nb: skål and skal get two IDs, and å, ø and æ stay in an ID', () => {
  assert.equal(idOf('nb', { lemma: 'skål' }), 'nb:lex:skål');
  assert.equal(idOf('nb', { lemma: 'skal' }), 'nb:lex:skal');
  assert.equal(idOf('nb', { lemma: 'på' }), 'nb:lex:på');
  assert.equal(idOf('nb', { lemma: 'være' }), 'nb:lex:være');
  assert.equal(idOf('nb', { lemma: 'brød' }), 'nb:lex:brød');
  assert.equal(idOf('nb', { lemma: 'kafé' }), 'nb:lex:kafe');
});

test('fr: every headword of the graph keeps the key the shared fold gives it', () => {
  const hws = JSON.parse(readFileSync(join(langDir('fr'), 'headwords.json'), 'utf8'));
  assert.ok(hws.length > 1000);
  const moved = hws.filter((h) => keyOf(h.lemma, 'fr') !== oldKey(h.lemma)).map((h) => h.lemma);
  assert.deepEqual(moved, []);
});

test('fr: every word-list entry gets the ID headwords.json holds for it', () => {
  const { list, data } = readLanguage('fr');
  const byKey = new Map(data.headwords.map((h) => [`${h.lemma}|${h.pos}`, h.id]));
  const wrong = list.filter((e) => byKey.has(`${e.lemma}|${e.pos}`) && idOf('fr', e) !== byKey.get(`${e.lemma}|${e.pos}`)).map((e) => e.lemma);
  assert.deepEqual(wrong, []);
});

test('zz: every headword of the test pack keeps its ID', () => {
  const hws = JSON.parse(readFileSync(join(REPO, 'scripts/graph/test/fixtures/lang-zz/curriculum-graph/languages/zz/headwords.json'), 'utf8'));
  assert.ok(hws.length > 10);
  const moved = hws.filter((h) => `zz:lex:${keyOf(h.lemma, 'zz')}` !== h.id && `zz:lex:${oldKey(h.lemma)}` === h.id).map((h) => h.lemma);
  assert.deepEqual(moved, []);
});
