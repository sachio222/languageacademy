// A cognate may be recognised by its sound. Jake ruled on 2026-11-29 that Norwegian cognates are words an English
// speaker recognises by ear (melk, brød, hånd, kjøkken), and design section 4.7 adds the kind `sound`, so
// scripts/graph/pairs.mjs COGNATE_KINDS includes it and checkPairShape takes it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPairShape } from '../pairs.mjs';

test('a pair file may give a cognate the kind sound', () => {
  const pair = { lesson: null, words: [{ id: 'nb:lex:melk', native: 'milk', kind: 'sound' }], falseFriends: [] };
  assert.deepEqual(checkPairShape(pair), []);
});
