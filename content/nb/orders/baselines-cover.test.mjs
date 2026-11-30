// The Norwegian outside orders cover their whole sources: every word that LearnNoW's twelve chapter vocabularies
// list resolves to a headword placed in baselines/book.json at the first chapter that lists it, and every entry of
// duome.eu's skills 1 to 62 resolves to a headword placed in baselines/app.json at the first skill that lists it.
//   node --test content/nb/orders/baselines-cover.test.mjs
//
// The row rule (content/nb/orders/predictions.md, written before the first word moves were built): a row names the
// headword whose lemma or form is its word, read whole as the run reads a spelling (resolve.mjs word). A verb printed
// as a form with its infinitive in brackets, "er (å være)", names the infinitive; any other bracketed note is dropped.
// Where the row gives a word class (n, v, a, d, p) and a headword of that class reads, the row names that one.
// A proper name names none, and neither does a phrase (a row of more than one word). The source lists are kept in
// sources/ beside this file, as parsed from the pages on 2026-11-30.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadGraph } from '../../../scripts/graph/load.mjs';
import { readPack } from '../../../scripts/plan/accept/pack.mjs';
import { makeResolver } from '../../../scripts/plan/accept/resolve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '..', '..', '..');
const BASE = join(REPO, 'curriculum-graph/languages/nb/baselines');
const pack = readPack(REPO, 'nb');
const graph = loadGraph(join(REPO, 'curriculum-graph'), 'nb', { languageModule: join(REPO, 'scripts/graph/nb/language.mjs'), native: 'en' });
const R = makeResolver({ graph, pack });
const hw = new Map(graph.headwords.map((h) => [h.id, h]));
const POS = { n: 'noun', v: 'verb', a: 'adjective', d: 'adverb', p: 'preposition' };

// Proper names a source lists as vocabulary. LearnNoW marks most with "(proper name)"; a word written with a capital
// and then a small letter is one too; NRK is the name of one organisation. duome.eu writes names in small letters.
const BOOK_NAMES = new Set(['NRK']);
const APP_NAMES = new Set(['norge', 'oslo', 'usa', 'sverige', 'frankrike', 'asia', 'danmark', 'europa', 'finland', 'spania', 'lofoten', 'stavanger', 'trondheim']);
// Rows whose class label differs from the pack's class for the same word: LearnNoW calls litt, mange, mye, veldig and
// the comparison forms mer, flere, mest and fortere adjectives, and takk a noun; the pack holds each as one word, an
// adverb, a determiner or an interjection, with those forms.
const SAME_WORD = new Set(['litt', 'mange', 'mye', 'veldig', 'takk', 'mer', 'flere', 'mest', 'fortere']);

export function wordOf(raw) {
  let w = String(raw ?? '').trim();
  const inf = /^(.+?)\s*\(å ([^)]+)\)$/.exec(w);
  if (inf) w = inf[2];
  return w.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}
const bare = (w) => w.replace(/[!?.…]+$/, '').trim();
const isPhrase = (w) => { const t = R.language.tokenize(bare(w)); return t.length !== 1 || t[0].surface !== bare(w); };
function named(w, code) {
  const r = R.word(bare(w));
  if (!r?.ids.length) return [];
  const want = POS[code];
  return want && r.ids.some((id) => hw.get(id)?.pos === want) ? r.ids.filter((id) => hw.get(id)?.pos === want) : r.ids;
}

const tsv = (f) => readFileSync(join(HERE, 'sources', f), 'utf8').trim().split('\n').slice(1).map((l) => l.split('\t'));
const book = tsv('learnnow-vocabulary.tsv').map(([chapter, row, , word, , , en, , code]) => ({ unit: Number(chapter), row: Number(row), word, w: wordOf(word), code: code ?? '', name: /\(proper name\)/.test(en ?? '') || /^\p{Lu}\p{Ll}/u.test(word) || BOOK_NAMES.has(wordOf(word)) }));
const app = tsv('duome-skills-1-62.tsv').map(([skill, , word]) => ({ unit: Number(skill), word, w: wordOf(word), code: '', name: APP_NAMES.has(wordOf(word).toLowerCase()) }));
const baseline = (f) => JSON.parse(readFileSync(join(BASE, f), 'utf8'));

function check(rows, file, what) {
  const words = new Map(baseline(file).words.map((m) => [m.id, m.unit]));
  const first = new Map();
  const unread = []; const wrongClass = [];
  for (const r of rows) {
    if (r.name || !r.w || isPhrase(r.w)) continue;
    const ids = named(r.w, r.code);
    if (!ids.length) { unread.push(`${what} ${r.unit}: ${r.word}`); continue; }
    if (r.code && !ids.some((id) => hw.get(id)?.pos === POS[r.code]) && !SAME_WORD.has(r.w)) wrongClass.push(`${what} ${r.unit}: ${r.word} (${r.code}) reads only as ${ids.join(', ')}`);
    for (const id of ids) if (!first.has(id) || first.get(id) > r.unit) first.set(id, r.unit);
  }
  const misplaced = [...first].filter(([id, u]) => words.get(id) !== u).map(([id, u]) => `${id}: first listed in ${what} ${u}, placed at ${words.get(id) ?? 'none'}`);
  return { unread, wrongClass, misplaced, named: first.size };
}

test('every word of LearnNoW chapters 1 to 12 reads to a headword of its class', () => {
  const r = check(book, 'book.json', 'chapter');
  assert.deepEqual(r.unread, [], `${r.unread.length} rows read to no headword`);
  assert.deepEqual(r.wrongClass, [], `${r.wrongClass.length} rows read only to another class`);
});

test('the book order places every word LearnNoW lists at the first chapter that lists it', () => {
  const r = check(book, 'book.json', 'chapter');
  assert.deepEqual(r.misplaced, [], `${r.misplaced.length} headwords not at their first chapter`);
});

test('every entry of duome.eu skills 1 to 62 reads to a headword, placed at the first skill that lists it', () => {
  const r = check(app, 'app.json', 'skill');
  assert.deepEqual(r.unread, [], `${r.unread.length} entries read to no headword`);
  assert.deepEqual(r.misplaced, [], `${r.misplaced.length} headwords not at their first skill`);
});

test('every word move quotes its source and names a headword', () => {
  for (const f of ['book.json', 'app.json']) {
    for (const m of baseline(f).words) {
      assert.ok(hw.has(m.id), `${f}: ${m.id} is no headword`);
      assert.ok(m.quote && m.at, `${f}: ${m.id} has no quote or place`);
    }
  }
});
