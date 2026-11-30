// Reuse report (read-only): does every word a unit teaches come back in the next three units?
//   node scripts/plan/accept/reuse.mjs <lang> [last unit, default the last order file] [--list] [--orders <dir>]
//        [--writeups <a.md,b.md>] [--repo <root>]
// The method's reuse rule: every new word comes back in a later lesson or reading at spaced intervals. Measured here as:
// a spelling a lesson of Unit N lists comes back when it appears in Units N+1 to N+3, in
//   (a) a lesson's examples: the phrases in brackets beside its spellings and the target-language text in its title
//       (order file), and the example sentences of its note under "Each lesson's place and fillers" (write-ups);
//   (b) a reading: its passage, its questions' answers, its word table and its glossary (module file).
// "exact" needs the same spelling; "any form" also takes another form of the same headword.
// It also gives the share that comes back later in the word's own unit, and lists the words that never come back
// by the last planned unit, in any form. For the last three units the window is cut at the last planned unit.
// A report, not a check: it exits 0. --list also prints the words that miss the three-unit window.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { languageOf } from '../../graph/language.mjs';
import { build } from './base.mjs';
import { isGuide } from './guides.mjs';
import { bare, spellings } from './resolve.mjs';

const REPO_ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

export async function runReuse({ repoRoot = REPO_ROOT, lang, last: LAST, list: LIST = false, orders, writeups = [] }) {
  const { graph, pack } = await build({ repoRoot, lang });
  orders ??= pack.paths.orders;
  LAST ??= Math.max(...readdirSync(orders).map((f) => Number(f.match(/^unit(\d+)\.json$/)?.[1] ?? 0)));
  const MOD = pack.paths.modules;
  const order = JSON.parse(readFileSync(join(orders, `unit${LAST}.json`), 'utf8'));
  const L = languageOf(graph);
  const index = L.buildFormIndex(graph);
  const isWord = L.targetWordTest(graph, index);
  const tokens = (text) => L.tokenize(text, { isWord }).map((t) => ({ norm: t.norm, heads: new Set(L.lookupTokenStrict(index, t).map((r) => r.headwordId)) }));
  const italics = (s) => [...String(s ?? '').matchAll(/\*([^*]+)\*/g)].map((m) => m[1]);

  // ---- sources: target-language text by unit and lesson
  const src = []; // { unit, lesson, text }  lesson 99 = the unit's reading
  for (const l of order.lessons) {
    if (Array.isArray(l.spellings)) continue;
    for (const m of String(l.spellings ?? '').matchAll(/\(([^)]*)\)/g)) for (const t of italics(m[1])) src.push({ unit: l.unit, lesson: l.lesson, text: t });
    if (!l.extra) for (const t of italics(l.title)) src.push({ unit: l.unit, lesson: l.lesson, text: t });
  }
  for (const file of writeups) { // example sentences of each planned lesson's note
    let unit = null; let places = false;
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const h = line.match(/^## Unit (\d+) \(planned/);
      if (h) { unit = Number(h[1]); places = false; continue; }
      if (/^## /.test(line)) { unit = null; continue; }
      if (!unit) continue;
      if (/^Each lesson's place and fillers/.test(line)) { places = true; continue; }
      if (/^(Every example word above|Reading \d+ uses|Why it is faster|\*\*)/.test(line)) { places = false; continue; }
      const m = places && line.match(/^- (\d+)(?: (?:and|to) (\d+))?: (.*)$/);
      if (!m) continue;
      let lesson = Number(m[2] ?? m[1]);
      const segs = m[3].split(/(?<=[.!?)»]) (\d+): /);
      segs.forEach((seg, i) => {
        if (i % 2 === 1) { lesson = Number(seg); return; }
        for (const t of italics(seg).filter((s) => /\s|[.!?…]/.test(s.trim()))) src.push({ unit, lesson, text: t });
      });
    }
  }
  const readings = new Map();
  for (const l of order.lessons.filter((x) => x.readingOf)) {
    let j; try { j = JSON.parse(readFileSync(join(MOD, `${l.readingOf}.json`), 'utf8')); } catch { readings.set(l.unit, 'no module file'); continue; }
    if (j.status === 'planned') { readings.set(l.unit, 'not written yet'); continue; }
    readings.set(l.unit, 'read');
    const gl = Array.isArray(j.glossary) ? j.glossary : Object.values(j.glossary ?? {});
    const texts = [...(j.passage ?? []).map((p) => p[lang]), ...(j.items ?? []).flatMap((it) => [it.answer, ...(it.accept ?? [])]), ...(j.vocabulary ?? []).map((v) => v[lang]), ...gl.map((g) => g[lang])].filter((x) => typeof x === 'string');
    for (const t of texts) src.push({ unit: l.unit, lesson: 99, text: t });
  }
  const seen = src.map((s) => { const ts = tokens(s.text); return { unit: s.unit, lesson: s.lesson, norms: new Set(ts.map((t) => t.norm)), heads: new Set(ts.flatMap((t) => [...t.heads])) }; });

  // ---- what each unit teaches, and where it comes back
  const back = (toks, where) => {
    const pool = seen.filter(where);
    const norms = new Set(pool.flatMap((p) => [...p.norms])); const heads = new Set(pool.flatMap((p) => [...p.heads]));
    const exact = toks.every((t) => norms.has(t.norm));
    return { exact, any: exact || toks.every((t) => norms.has(t.norm) || [...t.heads].some((h) => heads.has(h))) };
  };
  const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '-');
  const out = [];
  out.push(`Reuse report, Units 1 to ${LAST} of unit${LAST}.json. Readings: ${[...readings].map(([u, s]) => `${u} ${s}`).join(', ')}.`);
  out.push('unit | spellings taught | back in the next three units: exact, any form | back later in its own unit (any form) | never again by the last unit');
  const totals = { n: 0, exact: 0, any: 0, own: 0, never: 0, cut: 0 };
  for (let N = 1; N <= LAST; N += 1) {
    const taught = [];
    const first = new Set();
    for (const l of order.lessons.filter((x) => x.unit === N && (!x.extra || isGuide(x)))) for (const s0 of spellings(l.spellings)) { const s = bare(s0); const k = s.toLowerCase(); if (first.has(k)) continue; first.add(k); taught.push({ s, lesson: l.lesson, toks: tokens(s) }); }
    const rows = taught.filter((w) => w.toks.length).map((w) => {
      const win = back(w.toks, (p) => p.unit > N && p.unit <= N + 3);
      const own = back(w.toks, (p) => p.unit === N && p.lesson > w.lesson);
      const ever = back(w.toks, (p) => p.unit > N);
      return { ...w, win, own: own.any, never: !own.any && !ever.any };
    });
    const cut = N + 3 > LAST; const n = rows.length;
    const ex = rows.filter((r) => r.win.exact).length; const any = rows.filter((r) => r.win.any).length; const own = rows.filter((r) => r.own).length; const never = rows.filter((r) => r.never);
    if (!cut) { totals.n += n; totals.exact += ex; totals.any += any; totals.own += own; totals.never += never.length; } else totals.cut += 1;
    out.push(`Unit ${N} | ${n} | ${ex} (${pct(ex, n)}), ${any} (${pct(any, n)})${cut ? ` [window cut: ${N === LAST ? 'no later planned unit' : N + 1 === LAST ? `Unit ${LAST} only` : `Units ${N + 1} and ${LAST} only`}]` : ''} | ${own} (${pct(own, n)}) | ${never.length}`);
    out.push(`   never again by Unit ${LAST}: ${never.map((r) => `${r.s} (${N}.${r.lesson})`).join(', ') || 'none'}`);
    if (LIST) out.push(`   not back within three units: ${rows.filter((r) => !r.win.any).map((r) => `${r.s} (${N}.${r.lesson})`).join(', ') || 'none'}`);
  }
  out.push(`Units 1 to ${LAST - totals.cut} (full three-unit window): ${totals.n} spellings; back within three units ${totals.exact} exact (${pct(totals.exact, totals.n)}), ${totals.any} any form (${pct(totals.any, totals.n)}); back later in the same unit ${totals.own} (${pct(totals.own, totals.n)}); never again by Unit ${LAST}: ${totals.never}`);
  return out;
}

export async function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? REPO_ROOT);
  const orders = take('--orders'); const writeups = take('--writeups');
  const list = argv.includes('--list');
  const pos = argv.filter((a) => !a.startsWith('--'));
  const [lang] = pos; const last = pos.slice(1).find((a) => /^\d+$/.test(a));
  if (!lang) { process.stderr.write('usage: node scripts/plan/accept/reuse.mjs <lang> [last unit] [--list] [--orders <dir>] [--writeups <a.md,b.md>] [--repo <root>]\n'); return 2; }
  const lines = await runReuse({ repoRoot, lang, last: last ? Number(last) : undefined, list, orders: orders && resolvePath(orders), writeups: writeups ? writeups.split(',').map((f) => resolvePath(f)) : [] });
  process.stdout.write(`${lines.join('\n')}\n`);
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
