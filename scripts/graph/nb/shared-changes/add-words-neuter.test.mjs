// Shared change 1 (not applied): the word builder must take a neuter gender.
// Norwegian has three genders, en (m), ei (f) and et (n). scripts/graph/add-words.mjs GENDERS is ['m', 'f', 'm/f'],
// so `pnpm graph:add-words nb` refuses the first et noun ("gender n is not one of m, f, m/f"). The Norwegian pack is
// built through scripts/graph/nb/build-words.mjs, which passes neuter nouns through as m and writes n back.
// The change: add 'n' to GENDERS. This test fails until it is made.
//   node --test scripts/graph/nb/shared-changes/add-words-neuter.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { addWords } from '../../add-words.mjs';
import * as rules from '../inflect.mjs';
import paradigms from '../../../../curriculum-graph/languages/nb/paradigms.json' with { type: 'json' };

test('add-words builds a neuter (et) noun and keeps its gender', () => {
  const list = [{ lemma: 'hus', pos: 'noun', level: 'A1', gloss: 'house', gender: 'n' }];
  const out = addWords({ lang: 'nb', list, data: { headwords: [], forms: [], paradigms }, rules });
  assert.equal(out.headwords.length, 1);
  assert.equal(out.headwords[0].gender, 'n');
  assert.deepEqual(out.headwords[0].paradigms, ['nb:cx:noun.n-short']);
});
