// The audit of a language with no written course (the pack's settings.json says acceptance.reference "book"), read
// only. audit.mjs hands over to it; it reads the order file and the pack, never a course plan.
//   1. Unit N's reading: every word of its examples against what Units 1 to N have taught, and its own word table.
//   2. Every example of every lesson of Units 1 to N, against what the order has taught by the end of that lesson.
// A word is known when it is a name of the graph (capitalised), a spelling some lesson up to here lists, the lemma of a
// headword a lesson up to here places or the pair file makes known (a cognate), or a generated form of a known
// headword that the pack's regularForms cover (cell and ending) or whose paradigm a lesson up to here lists. Anything
// else is reported with its lesson: "not in the graph" when the graph cannot read it, else "not taught".
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { detectConstructions } from '../../graph/detect.mjs';
import { loadGraph } from '../../graph/load.mjs';
import { codeDir } from './pack-contract.mjs';
import { readPack } from './pack.mjs';
import { makeResolver } from './resolve.mjs';

export async function runAuditBook({ repoRoot, lang, order, orderFile, N }) {
  const pack = readPack(repoRoot, lang);
  const packJson = JSON.parse(readFileSync(join(pack.paths.graph, 'pack.json'), 'utf8'));
  const graph = loadGraph(join(repoRoot, 'curriculum-graph'), lang, { languageModule: join(repoRoot, codeDir(lang, packJson.code), 'language.mjs'), native: packJson.native });
  const R = makeResolver({ graph, pack });
  const L = R.language;
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  const free = new Set((graph.pair?.words ?? []).map((w) => w.id).filter((id) => hwById.has(id)));
  const RF = pack.regularForms;
  const mine = (order.lessons ?? []).filter((l) => l.unit <= N);
  const tag = (l) => `${l.unit}.${l.lesson}`;

  // What each lesson leaves known: headwords placed, spellings listed (as tokens), patterns listed.
  const placed = new Set(); const spelled = new Set(); const listedPat = new Set();
  const knownAfter = mine.map((l) => {
    for (const s of R.spellings(l.spellings)) {
      for (const id of R.read(s)?.ids ?? []) placed.add(id);
      for (const t of L.tokenize(R.bare(s), { isWord: R.isWord })) spelled.add(t.norm);
    }
    for (const p of [...(l.patterns ?? []), ...(l.gathers ?? [])]) listedPat.add(p);
    return { placed: new Set(placed), spelled: new Set(spelled), listedPat: new Set(listedPat) };
  });

  function status(t, k) {
    if (graph.names.has(t.fold) && /^\p{Lu}/u.test(t.surface)) return 'name';
    if (k.spelled.has(t.norm)) return 'spelled';
    const readings = L.lookupTokenStrict(R.index, t);
    if (!readings.length && !R.word(t.norm)) return null;
    const known = (h) => free.has(h) || k.placed.has(h);
    for (const r of readings) {
      const h = r.headwordId;
      if (!known(h)) continue;
      if (r.via === 'lemma') return free.has(h) ? 'cognate' : 'headword';
      const lem = R.norm(hwById.get(h)?.lemma ?? '');
      const suffix = t.norm.startsWith(lem) ? t.norm.slice(lem.length) : null;
      if (r.via === 'generated' && RF.cells.includes(r.cell ?? '') && RF.suffixes.includes(suffix)) return `regular ${r.cell}`;
      if (r.via === 'generated' && r.paradigmId && k.listedPat.has(r.paradigmId)) return `paradigm ${r.paradigmId}`;
    }
    const whole = R.word(t.norm);
    if (whole && !whole.isForm && whole.ids.some(known)) return 'headword';
    return readings.length || whole ? false : null;
  }
  const check = (texts, k) => {
    const misses = [];
    let words = 0;
    for (const text of texts) for (const t of L.tokenize(text, { isWord: R.isWord })) {
      words += 1;
      const s = status(t, k);
      if (!s) misses.push(`${t.surface} (${s === null ? 'not in the graph' : 'not taught'})`);
    }
    return { words, misses: [...new Set(misses)] };
  };

  const out = [];
  const file = String(orderFile).split('/').pop();
  const readingAt = mine.findIndex((l) => l.unit === N && l.kind === 'reading');
  if (readingAt < 0) out.push(`## 1. Unit ${N} reading: ${file} has no lesson of kind reading in Unit ${N}`);
  else {
    const l = mine[readingAt];
    const { words, misses } = check(l.examples ?? [], knownAfter[readingAt]);
    out.push(`## 1. Unit ${N} reading (${tag(l)} ${l.title ?? ''}) against Units 1 to ${N} of ${file} and its own word table`);
    out.push(`lines ${(l.examples ?? []).length}, words ${words}; not known: ${misses.length}`);
    if (misses.length) out.push(`  ${tag(l)} ${misses.join(', ')}`);
    // The listed patterns the reading's lines show, by the graph's detectors.
    const shown = new Set();
    for (const text of l.examples ?? []) {
      const toks = L.tokenize(text, { isWord: R.isWord });
      for (const c of detectConstructions(toks, toks.map((t) => L.lookupTokenStrict(R.index, t)), graph.constructions ?? [], graph.names)) shown.add(c);
    }
    const listed = [...knownAfter[readingAt].listedPat];
    const missing = listed.filter((p) => !shown.has(p));
    out.push(`patterns the reading shows (graph detectors): ${listed.length - missing.length} of ${listed.length} listed by then${missing.length ? `; not shown: ${missing.join(', ')}` : ''}`);
  }
  let lines = 0; let words = 0; let missed = 0; const rows = [];
  mine.forEach((l, i) => {
    if (l.kind === 'reading') return;
    const ex = l.examples ?? [];
    const r = check(ex, knownAfter[i]);
    lines += ex.length; words += r.words; missed += r.misses.length;
    if (r.misses.length) rows.push(`  ${tag(l)} ${r.misses.join(', ')}`);
  });
  out.push('', `## 2. Examples of Units 1 to ${N}, each against what the order has taught by the end of its lesson`, `lines ${lines}, words ${words}; not known: ${missed}`, ...rows);
  out.push('', `known from the start: ${free.size} cognates of the pair file; names: ${graph.names.size}`);
  return out;
}
