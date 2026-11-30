// The sizes a planned module may have, read from the French recipes: a lesson is held to the five-day first pass by the
// time model, and has no cap on its number of words.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readLimits } from '../limits.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

test('fr: a lesson has no word cap, and its first pass is timed by the recipe constants', () => {
  const limits = readLimits(REPO, 'fr');
  assert.equal(limits.lesson_words, undefined);
  assert.equal(limits.minutes, 35);
  assert.equal(limits.first_pass(12, 2, true), 35, '12 rows, 2 concept cards and the Verb forms step');
  assert.ok(limits.first_pass(12, 2, false) < 35, 'the same lesson with no verb forms');
  assert.ok(limits.first_pass(13, 0, false) <= 35, 'thirteen words and no pattern fit');
});
