// In the run with no written course, cognates are known words, not taught ones. The Norwegian plan's Lesson 4 is a
// guide to the words an English speaker knows by ear; the plan counts them as known from the guide at its 10 reading
// minutes, as the French course-mode run counts its cognates (base.mjs puts the pair's cognates in U.free, known in
// every order from the start). scripts/plan/accept/book.mjs reads the pair file (graph.pair.words) and passes those
// headwords as free, so every compared order knows them from the start and a guide that lists them is charged its
// reading time only. It reads the nb pack and needs the pinned frequency file (~/.languageacademy/frequency/nb.tsv or
// $LA_FREQUENCY_DIR); without it the test is skipped.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAcceptBook } from '../accept/book.mjs';
import { checkFrequency } from '../accept/pack.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const orderFile = join(REPO, 'content', 'nb', 'orders', 'unit1.json');
const order = JSON.parse(readFileSync(orderFile, 'utf8'));
const pair = JSON.parse(readFileSync(join(REPO, 'curriculum-graph', 'pairs', 'en-nb', 'cognates.json'), 'utf8'));
const frequencyMissing = (() => { try { checkFrequency(REPO, 'nb'); return false; } catch { return true; } })();

test('the no-course run counts the pair file\'s cognates as known, and the guide that lists them at its reading time', { skip: frequencyMissing && 'no pinned nb frequency file on this machine' }, async () => {
  const { lines } = await runAcceptBook({ repoRoot: REPO, lang: 'nb', order, orderFile: 'unit1.json', N: 1 });
  const items = lines.find((l) => l.startsWith('item set:'));
  assert.match(items, new RegExp(`words known from the start: ${pair.words.length}\\b`));
  const size = lines.find((l) => l.includes('no lesson over 35 first-pass minutes'));
  assert.match(size, /^ {2}pass/, size);
});
