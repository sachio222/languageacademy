// An outside order may take its words from the source's own word lists (a baseline's `words`, one move per word with
// the source's row quoted): each listed word goes to the unit whose list first names it, in the list's order, and
// the words no list names follow in the level-by-level order (frequency inside a level). A pattern the source places
// at unit i goes after unit i's words, the place the share rule gives it. With no `words`, the order is the old one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { placedOrder, wordMovesOf, movesOf } from '../accept/score.mjs';

// A tiny item set: six words at A1 (z: higher is more frequent) and two patterns with no needs.
const word = (id, z) => [id, { id, lemma: id, cls: 'N', level: 0, z, at: 1 }];
const pattern = (id) => [id, { id, role: 'frame', counted: true, needs: [], requires: [], anyOf: [], level: 0, at: 1 }];
const U = { words: new Map([word('w:a', 6), word('w:b', 5), word('w:c', 4), word('w:d', 3), word('w:e', 2), word('w:f', 1)]), patterns: new Map([pattern('p:x'), pattern('p:y')]) };
const baseline = (extra = {}) => ({
  levels: { A1: { units: 3 } },
  moves: [{ pattern: 'p:x', level: 'A1', unit: 1, quote: 'x' }, { pattern: 'p:y', level: 'A1', unit: 2, quote: 'y' }],
  ...extra,
});

test('with no word lists, the order is the level-by-level order with each pattern at its share', () => {
  const b = baseline();
  assert.deepEqual(wordMovesOf(b), []);
  assert.deepEqual(placedOrder(U, movesOf(b), wordMovesOf(b)), placedOrder(U, movesOf(b)));
  assert.deepEqual(placedOrder(U, movesOf(b)), ['w:a', 'w:b', 'p:x', 'w:c', 'w:d', 'p:y', 'w:e', 'w:f']);
});

test('listed words come first, by unit and in the list order; a pattern follows its unit; unlisted words follow by frequency', () => {
  const b = baseline({
    words: [
      { id: 'w:e', level: 'A1', unit: 1, quote: 'e row', at: 'chapter 1' },
      { id: 'w:c', level: 'A1', unit: 1, quote: 'c row', at: 'chapter 1' },
      { id: 'w:f', level: 'A1', unit: 2, quote: 'f row', at: 'chapter 2' },
      { id: 'w:e', level: 'A1', unit: 2, quote: 'e again', at: 'chapter 2' },
      { id: 'w:zz', level: 'A1', unit: 2, quote: 'not in the item set', at: 'chapter 2' },
    ],
  });
  assert.deepEqual(placedOrder(U, movesOf(b), wordMovesOf(b)), ['w:e', 'w:c', 'p:x', 'w:f', 'p:y', 'w:a', 'w:b', 'w:d']);
});
