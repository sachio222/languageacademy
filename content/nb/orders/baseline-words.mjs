// Writes the word moves of the Norwegian outside orders from their whole sources (sources/ beside this file):
// LearnNoW's chapter vocabularies 1 to 12 into baselines/book.json, duome.eu's skills 1 to 62 into baselines/app.json.
//   node content/nb/orders/baseline-words.mjs [--write]      prints the counts; --write replaces each file's "words" list
//
// The rule (predictions.md, "The rule for an outside order's words", applied to every row of the source since
// 2026-11-30, 11:00 UTC): a row names the headword whose lemma or form is its word, read whole as the run reads a
// spelling (resolve.mjs word). A verb printed as a form with its infinitive in brackets, "er (å være)", names the
// infinitive; any other bracketed note is dropped. Where the row gives a word class (n, v, a, d, p) and a headword of
// that class reads, the row names that one. A proper name names none, and neither does a phrase (a row of more than
// one word). A headword goes to the first unit (chapter or skill) whose list names it; inside a chapter, LearnNoW
// words keep the text where the book first uses them (01A before 01B) and then the list's own order; duome.eu words
// keep the list's order. Nothing here reads the plan, S or J. baselines-cover.test.mjs checks the result.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadGraph } from '../../../scripts/graph/load.mjs';
import { readPack } from '../../../scripts/plan/accept/pack.mjs';
import { makeResolver } from '../../../scripts/plan/accept/resolve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '..', '..', '..');
const BASE = join(REPO, 'curriculum-graph/languages/nb/baselines');
const READ = '2026-11-30';
const pack = readPack(REPO, 'nb');
const graph = loadGraph(join(REPO, 'curriculum-graph'), 'nb', { languageModule: join(REPO, 'scripts/graph/nb/language.mjs'), native: 'en' });
const R = makeResolver({ graph, pack });
const hw = new Map(graph.headwords.map((h) => [h.id, h]));
const POS = { n: 'noun', v: 'verb', a: 'adjective', d: 'adverb', p: 'preposition' };
// Proper names: LearnNoW marks most "(proper name)"; a word written with a capital and then a small letter is one;
// NRK names one organisation. duome.eu writes these place names in small letters.
const BOOK_NAMES = new Set(['NRK']);
const APP_NAMES = new Set(['norge', 'oslo', 'usa', 'sverige', 'frankrike', 'asia', 'danmark', 'europa', 'finland', 'spania', 'lofoten', 'stavanger', 'trondheim']);

function wordOf(raw) {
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
const book = tsv('learnnow-vocabulary.tsv').map(([chapter, row, , word, tr, infl, en, txt, code], i) => ({
  i, unit: Number(chapter), row: Number(row), word, code: code ?? '', txt: txt ?? '',
  name: /\(proper name\)/.test(en ?? '') || /^\p{Lu}\p{Ll}/u.test(word) || BOOK_NAMES.has(wordOf(word)),
  quote: [word, tr, infl, en, txt, code].filter(Boolean).join(' '), at: `Chapter ${chapter} vocabulary, text ${txt}, read ${READ}`,
}));
const app = tsv('duome-skills-1-62.tsv').map(([skill, name, word, gloss], i) => ({
  i, unit: Number(skill), word, code: '', txt: '', name: APP_NAMES.has(wordOf(word).toLowerCase()),
  quote: `${name}: ${word} - ${gloss}`, at: `skill ${skill}, read ${READ}`,
}));

function build(rows) {
  const seen = new Map(); const count = { rows: rows.length, names: 0, phrases: 0, named: 0 };
  const sorted = [...rows].sort((a, b) => a.unit - b.unit || a.txt.localeCompare(b.txt) || a.i - b.i);
  for (const r of sorted) {
    const w = wordOf(r.word);
    if (r.name) { count.names += 1; continue; }
    if (!w || isPhrase(w)) { count.phrases += 1; continue; }
    const ids = named(w, r.code);
    if (!ids.length) throw new Error(`row reads to no headword: ${r.unit} ${r.word}`);
    count.named += 1;
    for (const id of ids) if (!seen.has(id)) seen.set(id, { id, level: 'A1', unit: r.unit, quote: r.quote, at: r.at });
  }
  return { moves: [...seen.values()], count };
}

const out = { 'book.json': build(book), 'app.json': build(app) };
for (const [f, { moves, count }] of Object.entries(out)) {
  console.log(`${f}: ${count.rows} rows; ${count.names} proper names, ${count.phrases} phrases, ${count.named} words read to ${moves.length} headwords`);
  if (!process.argv.includes('--write')) continue;
  const path = join(BASE, f);
  const s = readFileSync(path, 'utf8');
  const start = s.indexOf('  "words": [\n');
  const end = s.indexOf('\n  ],\n  "moves": [');
  if (start < 0 || end < 0 || s.indexOf('  "words": [\n', start + 1) >= 0) throw new Error(`${f}: the words list is not where it should be`);
  const next = `${s.slice(0, start)}  "words": [\n${moves.map((m) => `    ${JSON.stringify(m)}`).join(',\n')}${s.slice(end)}`;
  JSON.parse(next);
  writeFileSync(path, next);
}
