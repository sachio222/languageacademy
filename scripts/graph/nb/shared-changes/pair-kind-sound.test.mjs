// Shared change 2 (not applied): a cognate may be recognised by its sound.
// Jake ruled on 2026-11-29 that Norwegian cognates are words an English speaker recognises by ear (melk, brød, hånd,
// kjøkken), and design section 4.7 adds the kind `sound`. scripts/graph/pairs.mjs COGNATE_KINDS is
// ['exact', 'accent', 'ending', 'close'], so checkPairShape refuses kind sound and pack-check fails on it. The
// Norwegian pair file records each of the 101 guide words as kind close with by: sound.
// The change: add 'sound' to COGNATE_KINDS. This test fails until it is made.
//   node --test scripts/graph/nb/shared-changes/pair-kind-sound.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPairShape } from '../../pairs.mjs';

test('a pair file may give a cognate the kind sound', () => {
  const pair = { lesson: null, words: [{ id: 'nb:lex:melk', native: 'milk', kind: 'sound' }], falseFriends: [] };
  assert.deepEqual(checkPairShape(pair), []);
});
