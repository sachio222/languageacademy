// Parity: the acceptance run reads French spellings through the language's form index (scripts/plan/accept/resolve.mjs)
// instead of the French ending table it held until stage (a) of the any-language design. This test resolves every
// spelling of the recorded French orders (content/fr/orders/withdrawn.json and unit3.json to unit15.json) both ways,
// and every vocabulary row of today's course as the run reads it for regular forms, and lists every difference.
//   (a) each spelling of an order, read whole as the run reads it (a word, a fixed spelling or a phrase)
//   (b) each spelling with its leading subject pronoun stripped, read as one word (regular forms the order lists)
//   (c) each vocabulary row of today's modules, stripped the same way, read as one word (regular forms today lists)
// The legacy reader below is the code accept.mjs held, kept here as the reference. A difference not listed in
// DIFFERENCES fails, and so does a listed one that no longer occurs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../accept/base.mjs';
import { makeResolver } from '../accept/resolve.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const ORDERS = join(REPO, 'content', 'fr', 'orders');
const FILES = ['withdrawn.json', ...Array.from({ length: 13 }, (_, i) => `unit${i + 3}.json`)];

// ---- the legacy reader (accept.mjs before stage (a))
function legacy(graph) {
  const norm = (s) => s.toLowerCase().replace(/[’]/g, "'").trim();
  const byLemma = new Map();
  for (const h of graph.headwords) { const k = norm(h.lemma); if (!byLemma.has(k)) byLemma.set(k, []); byLemma.get(k).push(h.id); }
  const bySurface = new Map();
  for (const f of graph.forms ?? []) { const k = norm(f.surface ?? ''); if (k && !bySurface.has(k)) bySurface.set(k, f.of); }
  const ENDS = [['issons', 'ir'], ['issez', 'ir'], ['issent', 'ir'], ['isse', 'ir'], ['isses', 'ir'], ['issions', 'ir'], ['is', 'ir'], ['it', 'ir'], ['i', 'ir'], ['ds', 'dre'], ['d', 'dre'], ['dons', 'dre'], ['dez', 'dre'], ['dent', 'dre'], ['du', 'dre'], ['due', 'dre'], ['dus', 'dre'], ['s', ''], ['x', ''], ['es', ''], ['e', ''], ['ne', ''], ['lle', 'l'], ['nnes', 'n'], ['le', 'l'], ['euse', 'eux'], ['ive', 'if'], ['ère', 'er'], ['aux', 'al'], ['ons', 'er'], ['ez', 'er'], ['ent', 'er'], ['es', 'er'], ['e', 'er'], ['é', 'er'], ['ée', 'er'], ['és', 'er'], ['ées', 'er'], ['ais', 'er'], ['ait', 'er'], ['aient', 'er'], ['ions', 'er'], ['iez', 'er'], ['ant', 'er'], ['erai', 'er'], ['era', 'er'], ['erais', 'er'], ['erait', 'er']];
  const one = (s) => byLemma.get(s) ?? (bySurface.get(s) ? [bySurface.get(s)] : null);
  const resolve = (s) => { const w = norm(s); for (const v of [w, ...ENDS.filter(([e]) => w.endsWith(e)).map(([e, r]) => w.slice(0, -e.length) + r)]) { const r = one(v); if (r) return { ids: r, isForm: v !== w || !byLemma.has(w) }; } return null; };
  const whole = (s) => {
    let r = resolve(s);
    if (!r && s.includes(' ')) { const parts = s.split(/\s+/).map(resolve).filter(Boolean); r = parts.length ? { ids: parts.flatMap((p) => p.ids), isForm: false } : null; }
    if (!r && s.endsWith("'")) r = resolve(s.slice(0, -1) + 'e');
    if (!r && /['-]/.test(s)) { const parts = s.split(/['-]/).filter(Boolean).map((t) => resolve(t) ?? resolve(t + 'e')).filter(Boolean); r = parts.length ? { ids: parts.flatMap((p) => p.ids), isForm: false } : null; }
    return r;
  };
  const SUBJ = /^(je|j'|tu|il|elle|on|nous|vous|ils|elles)\s*/;
  return { resolve, whole, strip: (s) => norm(s).replace(SUBJ, '') };
}

const show = (r) => (r ? `${[...new Set(r.ids)].join(',')}${r.isForm ? ' (form)' : ''}${r.unread?.length ? ` unread: ${r.unread.join(' ')}` : ''}` : 'not read');

// Every difference between the legacy reader and the form-index reader on the inputs above, as "(input class) <input>:
// legacy => now". Every other difference the two readers have is settled: the graph gained the forms the index could
// not read (feminine avocate, demie, étudiante, infirmière, patiente; participles mariée, mariés), and
// curriculum-graph/languages/fr/spelling-fallbacks.json holds 27 kept readings, so the recorded runs reproduce, and 4
// rows with no right graph form. The three left are spellings of withdrawn.json Units 6 to 8 with a part the graph
// cannot read. The legacy reader dropped that part without a word; the run now lists each under "not in the graph"
// and counts what the legacy reader counted. Only withdrawn.json 10 reads them, and it fails already, so its recorded
// lines do not move.
const DIFFERENCES = [
  '(a) pique-nique: fr:lex:piquer => fr:lex:piquer unread: nique',
  '(a) sûrement; en fait is taught whole and adds no spelling: fr:lex:en,fr:lex:fait,fr:lex:i => fr:lex:en,fr:lex:fait,fr:lex:i unread: is taught whole and adds no spelling',
  '(a) t-shirt: fr:lex:t => fr:lex:t unread: shirt',
];

test('every French spelling and row reads as before, except the listed differences', async () => {
  const { graph, ours, pack, paths } = await build({ repoRoot: REPO, lang: 'fr' });
  const old = legacy(graph);
  const now = makeResolver({ graph, pack });
  const spellingsOf = now.spellings;
  const found = new Set();
  const inputs = new Set();
  for (const f of FILES) for (const l of JSON.parse(readFileSync(join(ORDERS, f), 'utf8')).lessons) for (const s of spellingsOf(l.spellings)) inputs.add(s);
  for (const s of inputs) {
    const a = old.whole(s); const b = now.read(s);
    if (show(a) !== show(b)) found.add(`(a) ${s}: ${show(a)} => ${show(b)}`);
  }
  const rows = new Set([...inputs]);
  for (const m of ours) {
    let json; try { json = JSON.parse(readFileSync(join(paths.content, 'modules', `${m.key}.json`), 'utf8')); } catch { continue; }
    for (const v of json.vocabulary ?? []) if (v.fr) rows.add(v.fr);
  }
  for (const s of rows) {
    const k = old.strip(s);
    assert.equal(now.strip(s), k, `the row prefix strip reads ${JSON.stringify(s)} as before`);
    const a = old.resolve(k); const b = now.word(k);
    if (show(a) !== show(b)) found.add(`(${inputs.has(s) ? 'b' : 'c'}) ${k}: ${show(a)} => ${show(b)}`);
  }
  assert.deepEqual([...found].sort(), [...DIFFERENCES].sort());
});

test('every French fallback is needed: an unreadable entry is one the form index cannot read, a kept one it reads otherwise', async () => {
  const { graph, pack } = await build({ repoRoot: REPO, lang: 'fr' });
  const bare = makeResolver({ graph, pack: { ...pack, fallbacks: { kept: {}, unreadable: {} } } });
  const { kept, unreadable } = pack.fallbacks;
  for (const [s, e] of Object.entries(unreadable)) {
    assert.equal(bare.word(s), null, `${s}: the form index reads it, so it needs no fallback`);
    assert.ok(e.why && e.ids.length, `${s}: a fallback names its headwords and why`);
  }
  for (const [s, e] of Object.entries(kept)) {
    const index = e.phrase ? bare.read(s) : bare.word(s);
    assert.notEqual(show(index), show(e.ids.length ? { ids: e.ids, isForm: e.form, unread: e.unread ?? [] } : null), `${s}: the form index reads it the same way, so it needs no kept reading`);
    assert.ok(e.why, `${s}: a kept reading says why`);
  }
  assert.deepEqual([Object.keys(kept).length, Object.keys(unreadable).length], [27, 4]);
});
