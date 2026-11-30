// The word builder takes a neuter gender. Norwegian has three genders, en (m), ei (f) and et (n), and
// scripts/graph/add-words.mjs GENDERS includes n, so `pnpm graph:add-words nb` builds an et noun and keeps its gender.
import test from 'node:test';
import assert from 'node:assert/strict';
import { addWords } from '../add-words.mjs';
import * as rules from '../nb/inflect.mjs';
import paradigms from '../../../curriculum-graph/languages/nb/paradigms.json' with { type: 'json' };

test('add-words builds a neuter (et) noun and keeps its gender', () => {
  const list = [{ lemma: 'hus', pos: 'noun', level: 'A1', gloss: 'house', gender: 'n' }];
  const out = addWords({ lang: 'nb', list, data: { headwords: [], forms: [], paradigms }, rules });
  assert.equal(out.headwords.length, 1);
  assert.equal(out.headwords[0].gender, 'n');
  assert.deepEqual(out.headwords[0].paradigms, ['nb:cx:noun.n-short']);
});
