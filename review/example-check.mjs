// example-check: is every word of every example sentence taught by its lesson?
//
//   node review/example-check.mjs <lang> <order.json> <N> <examples.txt> [--names a,b,c] [--repo <root>]
//
// examples.txt holds one example a line, written "<lesson>|<text>", all from Unit N. Each word must be known by that
// lesson: listed by a lesson of Units 1 to N-1 or of Unit N up to that lesson, free from the start (Reference pages
// and cognates), placed by an earlier reading, or a name (the graph's names.json plus --names). A form counts when a
// lesson lists it, when the written course teaches it before Unit N, or when a paradigm generates it from a known
// headword. Words are read with the acceptance run's own spelling reader (scripts/plan/accept/resolve.mjs).
// Prints one line per example: "<N>.<lesson>: all tokens known by this lesson" or the words it does not know.
// Exit 0 when every example passes, 1 when one does not, 2 bad input.
//
// This is the team's check (exwall.mjs, kept with its planning notes), with its paths made relative to this
// repository so a reviewer can run it here. It needs a language with a written course (French); for a language with
// no written course, scripts/plan/accept/audit.mjs checks every example of the order file instead.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OWN_REPO = resolvePath(dirname(fileURLToPath(import.meta.url)), '..');

export async function main(argv) {
  const args = [...argv];
  const take = (n) => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? OWN_REPO);
  const extraNames = (take('--names') ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const [lang, orderFile, nArg, exFile] = args;
  if (!lang || !orderFile || !nArg || !exFile) { process.stderr.write('usage: node review/example-check.mjs <lang> <order.json> <N> <examples.txt> [--names a,b,c] [--repo <root>]\n'); return 2; }
  const N = Number(nArg);
  const order = JSON.parse(readFileSync(orderFile, 'utf8'));
  const { build } = await import(pathToFileURL(join(repoRoot, 'scripts', 'plan', 'accept', 'base.mjs')).href);
  const { makeResolver } = await import(pathToFileURL(join(repoRoot, 'scripts', 'plan', 'accept', 'resolve.mjs')).href);
  const { U, graph, ours, taughtAt, pack } = await build({ repoRoot, lang });
  if (!ours || !U?.free) { process.stderr.write(`${lang} has no written course; use scripts/plan/accept/audit.mjs\n`); return 2; }
  const RES = makeResolver({ graph, pack });
  const norm = RES.norm;
  const hw = new Map(graph.headwords.map((h) => [h.id, h]));
  const byLemma = new Map(); for (const h of graph.headwords) { const k = norm(h.lemma); if (!byLemma.has(k)) byLemma.set(k, []); byLemma.get(k).push(h.id); }
  const formsBySurface = new Map(); for (const f of graph.forms ?? []) { const k = norm(f.surface ?? ''); if (!k) continue; if (!formsBySurface.has(k)) formsBySurface.set(k, []); formsBySurface.get(k).push(f); }
  // Candidate headwords of a word: its lemma and listed forms, every reading the form index gives its tokens, and what
  // the acceptance run reads it as.
  const cands = (s) => {
    const w = norm(s); const out = [];
    for (const id of byLemma.get(w) ?? []) out.push({ id, via: 'lemma' });
    for (const f of formsBySurface.get(w) ?? []) out.push({ id: f.of, via: 'form', f });
    for (const t of RES.language.tokenize(w, { isWord: RES.isWord })) for (const r of RES.language.lookupTokenStrict(RES.index, t)) out.push({ id: r.headwordId, via: r.via === 'lemma' ? 'lemma' : 'rule' });
    for (const id of RES.word(w)?.ids ?? []) out.push({ id, via: 'rule' });
    return out;
  };
  const unitNo = (u) => Number(String(u).replace(/\D/g, ''));
  const LASTPREV = Math.max(...ours.filter((m) => unitNo(m.unit) <= N - 1).map((m) => m.position));
  const fold = (s) => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const names = new Set([...(graph.names ?? []), ...extraNames.map(fold)]);
  const isName = (p) => names.has(fold(p));

  function check(txt, cut) {
    const inScope = (x) => x.unit < N || (x.unit === N && x.lesson <= cut);
    const listed = new Set(); const placed = new Set();
    // A listed spelling places the headwords the acceptance run reads it as, and no other: devant, the preposition,
    // is also spelled like a participle of devoir, and listing it teaches no devoir. A spelling that names its
    // headword (`fait [faire]`) places that headword; its bare text is what is listed.
    for (const l of order.lessons.filter(inScope)) for (const s0 of RES.spellings(l.spellings)) {
      const s = RES.bare(s0);
      listed.add(norm(s)); for (const t of norm(s).split(/[\s'-]+/)) listed.add(t);
      for (const id of RES.read(s0)?.ids ?? []) placed.add(id);
    }
    const readingKeys = new Set(order.lessons.filter((l) => inScope(l) && l.readingOf).map((l) => l.readingOf));
    for (const m of ours) if (readingKeys.has(m.key)) for (const w of m.words) placed.add(w);
    const known = (id) => U.free.has(id) || placed.has(id);
    const bad = [];
    for (const raw of txt.split(/[^A-Za-zÀ-ÿœŒ'’-]+/)) {
      const tok = norm(raw).replace(/^-+|-+$/g, ''); if (!tok) continue;
      // a word written with a hyphen or an apostrophe that is a headword of its own (week-end, aujourd'hui) is read whole
      if (/['-]/.test(tok) && (isName(tok) || cands(tok).some((c) => c.via === 'lemma' && known(c.id)))) continue;
      const parts = tok.includes("'") ? [tok.split("'")[0] + "'", ...tok.split("'").slice(1)] : [tok];
      for (const p0 of parts.flatMap((p) => p.split('-'))) {
        const p = p0.trim(); if (!p || isName(p)) continue;
        let cs = cands(p); if (!cs.length && p.endsWith("'")) cs = cands(p.slice(0, -1) + 'e');
        if (!cs.length) { bad.push(`${p}: not in the graph`); continue; }
        // a graph form counts when listed, or taught by the written course before Unit N, or generated
        const ok = cs.some((c) => known(c.id) && (!c.f || listed.has(p) || (taughtAt.get(c.f.id) ?? 1e9) <= LASTPREV || c.f.kind === 'generated'));
        if (!ok) bad.push(`${p}: ${[...new Set(cs.map((c) => `${hw.get(c.id)?.lemma}${known(c.id) ? '' : ' (headword not taught)'}${c.f ? ` [${c.f.cell} written course @${taughtAt.get(c.f.id) ?? 'never'}]` : ''}`))].join(' | ')}`);
      }
    }
    return [...new Set(bad)];
  }

  let failed = 0;
  for (const line of readFileSync(exFile, 'utf8').split('\n').filter(Boolean)) {
    const i = line.indexOf('|'); const l = line.slice(0, i); const t = line.slice(i + 1);
    const b = check(t, Number(l));
    if (b.length) failed += 1;
    console.log(`${N}.${l}: ${b.length ? 'NOT KNOWN by this lesson: ' + b.join('; ') : 'all tokens known by this lesson'}`);
  }
  return failed ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
