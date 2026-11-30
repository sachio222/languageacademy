// Unit audit (read-only), any language.
//   node scripts/plan/accept/audit.mjs <lang> <order.json> <N> [--next] [--repo <root>]
// 1. Unit N's own reading: coverage against the order's Units 1..N.
// 2. Orphan forms: forms of headwords the order places in Units 1..N that today teaches (b) in today's Unit N,
//    (c) at any position up to the end of today's Unit N, but that no lesson of Units 1..N spells.
// 3. (--next only) Today's Unit N+1.
// The target-language text of a module sits under the key named by the language code (vocabulary[].<lang>, ...); the
// regular forms counted as known from their headword come from the pack's regularForms.
// A pack whose settings.json says acceptance.reference "book" has no written course: the audit is audit-book.mjs,
// which reads the order file alone.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { detectConstructions } from '../../graph/detect.mjs';
import { languageName } from '../../graph/pairs.mjs';
import { build } from './base.mjs';
import { runAuditBook } from './audit-book.mjs';
import { PackError, readPack } from './pack.mjs';
import { makeResolver } from './resolve.mjs';

const REPO_ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const short = (id) => id.replace(/^[a-z]+:cx:/, '');

export async function runAudit({ repoRoot = REPO_ROOT, lang, order, orderFile, N, next = false }) {
  if (readPack(repoRoot, lang).reference === 'book') return runAuditBook({ repoRoot, lang, order, orderFile, N });
  const { U, ours, graph, taughtAt, pack, plan } = await build({ repoRoot, lang });
  const unitNo = (u) => Number(String(u).replace(/\D/g, ''));
  const readingMods = ours.filter((m) => unitNo(m.unit) === N && m.kind === 'reading');
  if (readingMods.length !== 1) throw new PackError(`today's Unit ${N} has ${readingMods.length} modules of kind reading: ${readingMods.map((m) => m.key).join(', ')}`);
  const READING = readingMods[0].key;
  const LAST = Math.max(0, ...ours.filter((m) => unitNo(m.unit) <= N).map((m) => m.position));
  const FIRST = Math.min(...ours.filter((m) => unitNo(m.unit) === N).map((m) => m.position));
  const keyAt = new Map(ours.map((m) => [m.position, m.key]));

  // ---- spellings -> headwords, as accept.mjs reads them
  const Rd = makeResolver({ graph, pack });
  const { norm, spellings } = Rd;
  const resolve = Rd.word;
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  const mine = order.lessons.filter((l) => l.unit <= N);
  const tag = (i) => `${mine[i].unit}.${mine[i].lesson}`;
  const placed = new Map();
  mine.forEach((l, i) => {
    for (const s of spellings(l.spellings)) {
      const r = Rd.read(s);
      if (!r) continue;
      for (const w of r.ids) if (U.words.has(w) && !placed.has(w)) placed.set(w, i);
    }
  });
  const readingIdx = new Map(mine.map((l, i) => [l.readingOf, i]).filter(([k]) => k));
  const viaReading = new Map(); // headword -> reading lesson index (accept places a reading's own words at the reading)
  for (const m of ours.filter((x) => x.position <= LAST)) for (const w of m.words) if (!placed.has(w) && m.kind === 'reading' && m.written && readingIdx.has(m.key)) viaReading.set(w, readingIdx.get(m.key));

  const L = Rd.language;
  const index = Rd.index;
  const isWord = Rd.isWord;
  // spelled forms: every token of every spelling in Units 1..N, with its lesson (a named headword is no token)
  const spelled = new Map();
  mine.forEach((l, i) => { for (const s of spellings(l.spellings)) for (const t of L.tokenize(Rd.bare(s), { isWord })) if (!spelled.has(t.norm)) spelled.set(t.norm, i); });
  // spelled forms by headword: "headword|token" for every token of every spelling, with the headwords the run reads it
  // as (the whole spelling's reading for a one-token spelling, each token's own reading in a phrase). An orphan form
  // counts as spelled only when a lesson spells it as a form of its own headword, so a listed homograph (the noun sens)
  // does not hide a form of another headword (sens of sentir).
  const spelledAs = new Set();
  mine.forEach((l) => {
    for (const s of spellings(l.spellings)) {
      const toks = L.tokenize(Rd.bare(s), { isWord });
      if (toks.length === 1) { for (const h of Rd.read(s)?.ids ?? []) spelledAs.add(`${h}|${toks[0].norm}`); continue; }
      for (const t of toks) for (const h of Rd.word(L.strictKey(t))?.ids ?? []) spelledAs.add(`${h}|${t.norm}`);
    }
  });
  const listedPat = new Map(); mine.forEach((l, i) => { for (const p of l.patterns ?? []) if (!listedPat.has(p)) listedPat.set(p, i); });
  const hwKnown = (h) => U.free.has(h) || placed.has(h);
  const lemma = (h) => hwById.get(h)?.lemma ?? h;
  const firstTaught = (r) => { const a = taughtAt.get(r.nodeId); const b = taughtAt.get(r.headwordId); return [a, b]; };

  const out = [];
  const P = (...s) => out.push(...s);
  const target = languageName(lang); const native = languageName(plan.native);

  // ================= 1. Unit N reading coverage
  const R = JSON.parse(readFileSync(join(pack.paths.modules, `${READING}.json`), 'utf8'));
  const vocabTexts = (R.vocabulary ?? []).map((v) => v[lang]);
  const glossTexts = (Array.isArray(R.glossary) ? R.glossary : Object.values(R.glossary ?? {})).map((g) => g[lang]).filter(Boolean);
  const itemTexts = (R.items ?? []).flatMap((it) => [it.answer, ...(it.accept ?? []), ...[...String(it.hint ?? '').matchAll(/\{([^}]*)\}/g)].map((m) => m[1].replace(/\.\.\.|…/g, ''))]).filter((x) => typeof x === 'string');
  const passageTexts = (R.passage ?? []).map((p) => p[lang]).filter(Boolean);
  const vocabNorms = new Set(vocabTexts.flatMap((t) => L.tokenize(t, { isWord }).map((x) => x.norm)));
  const glossNorms = new Set(glossTexts.flatMap((t) => L.tokenize(t, { isWord }).map((x) => x.norm)));
  const words = new Map(); // norm -> { readings, src:Set, surface }
  const patternsUsed = new Map();
  for (const [src, texts] of [['passage', passageTexts], ['items', itemTexts], ['vocab', vocabTexts], ['glossary', glossTexts]]) {
    for (const text of texts) {
      const toks = L.tokenize(text, { isWord });
      const rd = toks.map((t) => L.lookupTokenStrict(index, t));
      for (const c of detectConstructions(toks, rd, graph.constructions ?? [], graph.names)) { if (!patternsUsed.has(c)) patternsUsed.set(c, new Set()); patternsUsed.get(c).add(src); }
      toks.forEach((t, i) => {
        if (!words.has(t.norm)) words.set(t.norm, { readings: rd[i], src: new Set(), surface: t.surface, name: graph.names.has(t.fold) && /^\p{Lu}/u.test(t.surface) });
        words.get(t.norm).src.add(src);
      });
    }
  }
  // the regular-form rule: a reading r of token norm w is known through a listed regular paradigm or elision (null if not)
  const RF = pack.regularForms;
  const regularCell = (c) => RF.cells.includes(c ?? '');
  function regularCovers(w, r) {
    const h = r.headwordId;
    if (RF.elision && r.cell === RF.elision.cell && listedPat.has(RF.elision.pattern)) return 'elision of known word';
    if (r.via === 'generated') {
      const lem = norm(lemma(h)); const suf = w.startsWith(lem) ? w.slice(lem.length) : null;
      if (regularCell(r.cell) && RF.suffixes.includes(suf)) return `regular ${r.cell} of ${lemma(h)}`;
      if (r.paradigmId && listedPat.has(r.paradigmId) && !regularCell(r.cell)) return `${short(r.paradigmId)} (${tag(listedPat.get(r.paradigmId))}) of ${lemma(h)}`;
    }
    return null;
  }
  // status of one word: known (how) or not
  function status(w, x) {
    if (x.name) return { ok: true, how: 'name' };
    if (!x.readings.length) return { ok: false, how: 'not in graph' };
    if (spelled.has(w)) return { ok: true, how: `spelled ${tag(spelled.get(w))}` };
    const hows = [];
    for (const r of x.readings) {
      const h = r.headwordId;
      if (r.via === 'lemma') { if (U.free.has(h)) return { ok: true, how: 'free' }; if (placed.has(h)) return { ok: true, how: `headword ${tag(placed.get(h))}` }; if (viaReading.has(h)) hows.push(`reading-placed ${tag(viaReading.get(h))}`); continue; }
      if (!hwKnown(h)) continue;
      const reg = regularCovers(w, r); if (reg) return { ok: true, how: reg };
    }
    for (const r of x.readings) { // accept.mjs charges a taught form of a placed headword to the headword's lesson when today teaches it in Units 1..N
      const h = r.headwordId; const [fp] = firstTaught(r); const at = placed.has(h) ? placed.get(h) : viaReading.get(h);
      if (r.via !== 'lemma' && at !== undefined && fp !== undefined && fp <= LAST) hows.push(`accept charges it with the headword at ${tag(at)} (today @${fp}), not spelled`);
    }
    return { ok: false, how: hows.join('; ') || 'missing' };
  }
  const rows = [...words].map(([w, x]) => ({ w, x, s: status(w, x) }));
  const known = rows.filter((r) => r.s.ok); const not = rows.filter((r) => !r.s.ok);
  P(`## 1. Unit ${N} reading (${READING}, today @${readingMods[0].position}) coverage at the end of Unit ${N} of ${orderFile.split('/').pop()}`);
  P(`text fields: passage[].${lang} (${passageTexts.length}, image captions included), items[].answer + accept[] + {..} in hint (${(R.items ?? []).length} items; question/cue are ${native}), vocabulary[].${lang} (${vocabTexts.length}), glossary[].${lang} (${glossTexts.length})`);
  P(`distinct ${target} tokens: ${rows.length}; learner has ${known.length}; lacks ${not.length}`);
  const howCount = new Map(); for (const r of known) { const k = r.s.how.split(' ')[0]; howCount.set(k, (howCount.get(k) ?? 0) + 1); }
  P(`  has, by route: ${[...howCount].map(([k, n]) => `${k} ${n}`).join(', ')}`);
  const viaForm = (h) => spellings(mine[placed.get(h)].spellings).filter((s) => resolve(s)?.ids.includes(h)).join(', ');
  P(`  had only because a form placed the headword (lemma itself never spelled): ${known.filter((r) => r.s.how.startsWith('headword')).map((r) => { const h = r.x.readings.find((q) => placed.has(q.headwordId)).headwordId; return `${r.w} [${r.s.how} via "${viaForm(h)}"]`; }).join('; ') || 'none'}`);
  P(`  regular/elided routes used: ${known.filter((r) => /^(regular|elision|verb|ptcp|adj)/.test(r.s.how) || r.s.how.includes('(')).map((r) => `${r.w} [${r.s.how}]`).join('; ')}`);
  P('NOT had (word: headword(s) | today first teaches form@pos / headword@pos module | in vocab table / in glossary | sources | note):');
  for (const r of not.sort((a, b) => a.w.localeCompare(b.w, L.locale))) {
    const rs = r.x.readings;
    const hs = [...new Set(rs.map((q) => q.headwordId))];
    const tt = rs.map((q) => { const [a, b] = firstTaught(q); return `${q.via === 'lemma' ? '' : `${q.cell}@${a ?? '-'} / `}${lemma(q.headwordId)}@${b ?? '-'}${b ? ` ${keyAt.get(b)}` : ''}`; });
    P(`  ${r.w}: ${hs.map(lemma).join(' | ') || '-'} | ${[...new Set(tt)].join(' ; ') || '-'} | vocab ${vocabNorms.has(r.w) ? 'yes' : 'no'} / gloss ${glossNorms.has(r.w) ? 'yes' : 'no'} | ${[...r.x.src].join('+')} | ${r.s.how}`);
  }
  P('counted patterns the reading uses (graph detectors on every text; listed in order at):');
  for (const [c, srcs] of [...patternsUsed].filter(([c]) => U.patterns.get(c)?.counted).sort()) P(`  ${short(c)}: ${listedPat.has(c) ? tag(listedPat.get(c)) : 'NOT LISTED (today @' + (U.patterns.get(c).at ?? '-') + ')'} [${[...srcs].join('+')}]`);
  const uncounted = [...patternsUsed.keys()].filter((c) => !U.patterns.get(c)?.counted);
  P(`  (uncounted or chunk patterns detected: ${uncounted.map(short).join(', ') || 'none'})`);

  // ================= 2. Orphan forms
  // candidates: every graph.forms entry (irregular) plus every generated form node today teaches (from the form index)
  const formIds = new Set(graph.forms.map((f) => f.id));
  const genNodes = new Map();
  for (const rs of index.values()) for (const r of rs) if (r.nodeId && !formIds.has(r.nodeId) && r.via === 'generated' && taughtAt.has(r.nodeId) && !genNodes.has(r.nodeId)) genNodes.set(r.nodeId, { id: r.nodeId, of: r.headwordId, cell: r.cell, surface: r.surface, kind: 'generated' });
  const candidates = [...graph.forms.map((f) => ({ ...f, kind: 'irregular' })), ...genNodes.values()];
  const orphans = []; const freeSkipped = { b: 0, c: 0, list: [] }; const regularSkipped = { b: 0, c: 0 }; const notPlaced = [];
  for (const f of candidates) {
    const pos = taughtAt.get(f.id); if (pos === undefined || pos > LAST) continue;
    const inN = pos >= FIRST;
    const toks = L.tokenize(f.surface, { isWord });
    if (!toks.length) continue;
    if (toks.length === 1 ? spelledAs.has(`${f.of}|${toks[0].norm}`) : toks.every((t) => spelled.has(t.norm)) && toks.some((t) => spelledAs.has(`${f.of}|${t.norm}`))) continue; // spelled as a form of its own headword in some lesson of Units 1..N
    const w = toks[0].norm;
    const rds = toks.length === 1 ? L.lookupTokenStrict(index, toks[0]).filter((r) => r.headwordId === f.of) : [];
    if (rds.some((r) => regularCovers(w, r))) { regularSkipped.c += 1; if (inN) regularSkipped.b += 1; continue; }
    if (U.free.has(f.of)) { freeSkipped.c += 1; if (inN) freeSkipped.b += 1; freeSkipped.list.push(`${f.surface}@${pos}`); continue; }
    const i = placed.has(f.of) ? placed.get(f.of) : viaReading.get(f.of);
    if (i === undefined) { notPlaced.push(`${f.surface}(${lemma(f.of)})@${pos}`); continue; }
    orphans.push({ f, pos, i, inN, how: placed.has(f.of) ? 'spelling' : 'reading' });
  }
  orphans.sort((a, b) => a.pos - b.pos || a.f.of.localeCompare(b.f.of));
  const ob = orphans.filter((o) => o.inN);
  P('', `## 2. Orphan forms: headword placed by the order in Units 1-${N}, today teaches the form at or before ${LAST} (end of today's Unit ${N}), exact surface spelled in no lesson of Units 1-${N}`);
  P(`(b) today's Unit ${N} (${FIRST}-${LAST}): ${ob.length} orphans (${ob.filter((o) => o.f.kind === 'irregular').length} graph.forms, ${ob.filter((o) => o.f.kind === 'generated').length} generated). (c) positions <= ${LAST}: ${orphans.length} orphans (${orphans.filter((o) => o.f.kind === 'irregular').length} graph.forms, ${orphans.filter((o) => o.f.kind === 'generated').length} generated).`);
  P(`excluded: free-word forms (b) ${freeSkipped.b}, (c) ${freeSkipped.c}; regular-paradigm/elision forms (b) ${regularSkipped.b}, (c) ${regularSkipped.c}; forms of headwords the order does not place in Units 1-${N}: ${notPlaced.length}${notPlaced.length ? ` (${notPlaced.join(' ')})` : ''}`);
  P(`free-word forms excluded (c): ${freeSkipped.list.join(' ') || 'none'}`);
  P(`orphans by headword (headword (order lesson placing it [via spelling|reading]; today @pos module): surface cell [kind] ... ; * = in today's Unit ${N}):`);
  const byHead = new Map(); for (const o of orphans) { const k = `${lemma(o.f.of)}|${tag(o.i)} via ${o.how}|@${o.pos} ${keyAt.get(o.pos)}`; if (!byHead.has(k)) byHead.set(k, []); byHead.get(k).push(o); }
  for (const [k, os] of byHead) { const [h, t, at] = k.split('|'); P(`  ${os[0].inN ? '*' : ' '}${h} (order ${t}; today ${at}): ${os.map((o) => `${o.f.surface} ${o.f.cell}${o.f.kind === 'generated' ? ' [gen]' : ''}`).join(', ')}`); }

  // ================= 3. Today's Unit N+1 (only with --next)
  if (next) {
    P('', `## 3. Today's Unit ${N + 1}`);
    const fmtForms = (h) => graph.forms.filter((f) => f.of === h && taughtAt.has(f.id)).sort((a, b) => taughtAt.get(a.id) - taughtAt.get(b.id)).map((f) => `${f.surface}@${taughtAt.get(f.id)}:${f.cell}`).join(' ');
    for (const m of ours.filter((x) => unitNo(x.unit) === N + 1)) {
      P(`${m.position} ${m.key} [${m.kind}] "${m.title}"`);
      P(`  words (${m.words.length}): ${m.words.map((w) => U.words.get(w)?.lemma ?? w).join(', ') || '-'}${m.patterns.length ? ` | patterns: ${m.patterns.map(short).join(', ')}` : ''}`);
      const verbsHere = new Set(m.words.filter((w) => hwById.get(w)?.pos === 'verb'));
      for (const f of graph.forms) if (taughtAt.get(f.id) === m.position && hwById.get(f.of)?.pos === 'verb') verbsHere.add(f.of);
      const bare = [];
      for (const v of verbsHere) { const s = fmtForms(v); if (!s) { bare.push(lemma(v)); continue; } P(`  ${lemma(v)}${m.words.includes(v) ? '' : ` (headword @${taughtAt.get(v) ?? '-'})`}: ${s}`); }
      if (bare.length) P(`  verbs with no taught forms: ${bare.join(', ')}`);
    }
  }
  return out;
}

export async function main(argv) {
  const i = argv.indexOf('--repo'); const repoRoot = i < 0 ? REPO_ROOT : resolvePath(argv.splice(i, 2)[1]);
  const next = argv.includes('--next');
  const pos = argv.filter((a) => !a.startsWith('--'));
  const [lang, orderFile, nArg] = pos;
  const N = Number(nArg);
  if (!lang || !orderFile || !Number.isInteger(N)) { process.stderr.write('usage: node scripts/plan/accept/audit.mjs <lang> <order.json> <N> [--next] [--repo <root>]\n'); return 2; }
  try {
    const order = JSON.parse(readFileSync(orderFile, 'utf8'));
    const lines = await runAudit({ repoRoot, lang, order, orderFile, N, next });
    process.stdout.write(`${lines.join('\n')}\n`);
    return 0;
  } catch (e) {
    if (e instanceof PackError || e instanceof SyntaxError || e.code === 'ENOENT') { process.stderr.write(`${e.message}\n`); return e instanceof PackError && /modules of kind reading/.test(e.message) ? 1 : 2; }
    throw e;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
