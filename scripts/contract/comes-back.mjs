// comes-back (lesson contract, unit level): does every spelling a unit teaches come back within the next three units?
//
// The measure is the reuse report's, scripts/plan/accept/reuse.mjs. That tool prints lines and reads its texts from
// write-up files; this is the same count returned as data, with the texts handed in, so a language's adapter can give
// every place its plan records sentences. The logic below is copied from runReuse; comes-back.test.mjs holds the two
// to the same numbers on the French plan.
//
// A spelling a lesson of Unit N lists is back when every word of it is used, as that spelling or as another form of
// the same headword, in Units N+1 to N+3, in
//   - the phrases in brackets beside a lesson's spellings and the target-language text in a lesson's title (order file)
//   - a lesson's `examples` in the order file
//   - texts: [{ unit, lesson, text }] from the adapter (example sentences, drafted readings)
//   - a written reading: its passage, answers, word table and glossary (the module a reading row names)
//
// countReuse({ ctx, order, texts }) -> Map(unit -> { taught, exact, notBack: [{ text, lesson }], never: [{ text, lesson }],
//                                                    cut, window, last })
//   notBack   spellings not back in any form inside the window
//   never     spellings not back in any form in any later unit, nor later in their own unit
//   cut       the plan ends before Unit N+3, so the window is shorter than three units
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isGuide } from '../plan/accept/guides.mjs';
import { bare, spellings } from '../plan/accept/resolve.mjs';

const italics = (s) => [...String(s ?? '').matchAll(/\*([^*]+)\*/g)].map((m) => m[1]);

export function countReuse({ ctx, order, texts = [] }) {
  const { L, R, lang, pack } = ctx;
  const tokens = (text) => L.tokenize(text, { isWord: R.isWord }).map((t) => ({ norm: t.norm, heads: new Set(L.lookupTokenStrict(R.index, t).map((r) => r.headwordId)) }));
  const last = Math.max(0, ...order.lessons.map((l) => l.unit));

  const src = [...texts]; // { unit, lesson, text }; lesson 99 is the unit's reading
  for (const l of order.lessons) {
    for (const text of l.examples ?? []) src.push({ unit: l.unit, lesson: l.lesson, text });
    if (!Array.isArray(l.spellings)) for (const m of String(l.spellings ?? '').matchAll(/\(([^)]*)\)/g)) for (const text of italics(m[1])) src.push({ unit: l.unit, lesson: l.lesson, text });
    if (!l.extra) for (const text of italics(l.title)) src.push({ unit: l.unit, lesson: l.lesson, text });
  }
  for (const l of order.lessons.filter((x) => x.readingOf)) {
    let j; try { j = JSON.parse(readFileSync(join(pack.paths.modules, `${l.readingOf}.json`), 'utf8')); } catch { continue; }
    if (j.status === 'planned') continue;
    const gl = Array.isArray(j.glossary) ? j.glossary : Object.values(j.glossary ?? {});
    const read = [...(j.passage ?? []).map((p) => p[lang]), ...(j.items ?? []).flatMap((it) => [it.answer, ...(it.accept ?? [])]), ...(j.vocabulary ?? []).map((v) => v[lang]), ...gl.map((g) => g[lang])].filter((x) => typeof x === 'string');
    for (const text of read) src.push({ unit: l.unit, lesson: 99, text });
  }
  const seen = src.map((s) => { const ts = tokens(s.text); return { unit: s.unit, lesson: s.lesson, norms: new Set(ts.map((t) => t.norm)), heads: new Set(ts.flatMap((t) => [...t.heads])) }; });
  const back = (toks, where) => {
    const pool = seen.filter(where);
    const norms = new Set(pool.flatMap((p) => [...p.norms])); const heads = new Set(pool.flatMap((p) => [...p.heads]));
    const exact = toks.every((t) => norms.has(t.norm));
    return { exact, any: exact || toks.every((t) => norms.has(t.norm) || [...t.heads].some((h) => heads.has(h))) };
  };

  const out = new Map();
  for (let N = 1; N <= last; N += 1) {
    const taught = []; const first = new Set();
    for (const l of order.lessons.filter((x) => x.unit === N && (!x.extra || isGuide(x)))) for (const s0 of spellings(l.spellings)) {
      const text = bare(s0); const k = text.toLowerCase();
      if (first.has(k)) continue;
      first.add(k); taught.push({ text, lesson: l.lesson, toks: tokens(text) });
    }
    const rows = taught.filter((w) => w.toks.length).map((w) => {
      const win = back(w.toks, (p) => p.unit > N && p.unit <= N + 3);
      const own = back(w.toks, (p) => p.unit === N && p.lesson > w.lesson);
      const ever = back(w.toks, (p) => p.unit > N);
      return { text: w.text, lesson: w.lesson, win, never: !own.any && !ever.any };
    });
    const cut = N + 3 > last;
    const to = Math.min(N + 3, last);
    out.set(N, {
      taught: rows.length, exact: rows.filter((r) => r.win.exact).length,
      notBack: rows.filter((r) => !r.win.any).map(({ text, lesson }) => ({ text, lesson })),
      never: rows.filter((r) => r.never).map(({ text, lesson }) => ({ text, lesson })),
      cut, last,
      window: N === last ? `the units after Unit ${N} (none is planned yet)` : to === N + 1 ? `Unit ${to}` : `Units ${N + 1} to ${to}`,
    });
  }
  return out;
}
