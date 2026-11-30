// How the acceptance run scores an order of lessons, the same for every language and both reference modes (accept.mjs
// against today's course, book.mjs against the textbook order when a language has no written course).
//
// A lesson here is { words, patterns, order, fk, forms, extra, guide?, minutes?, unit, key }: the headwords and
// patterns it teaches, in order; fk the spelled forms it charges, as "headword|spelling" keys; extra for a reading's
// word table, practice set or exam, which costs only its items and counts toward no unit.
//
//   timed(list, cost)            each lesson with its study minutes: c0 a lesson, cw a word, cf a form, cp a pattern,
//                                cost.unit more every cost.every teaching lessons; a guide costs its own minutes plus
//                                its words and forms
//   makeSentences(...)           -> sentences(list): S after every lesson, with VP, K and F (see below)
//   J(series, H)                 the average of S over the first H study hours
//   movesOf(baseline)            a baseline file's moves as [pattern, level index, share of the level]
//   placedOrder(U, moves)        the level-by-level order with each moved pattern at its source's place
//   baselineLessons(seq, ctx)    an order of items packed into lessons of PACK_SPELLINGS spellings and PACK_PATTERNS
//                                patterns, each verb's forms with it or with the pattern its tense waits for
import { roles } from '../method-score.mjs';
import { LEVELS, textbookOrder } from '../speed.mjs';

// Method constants: the lesson size outside orders and carried words are packed into (spellings, forms counted, and
// patterns), and the reading minutes of a guide.
export const PACK_SPELLINGS = 12;
export const PACK_PATTERNS = 2;
export const GUIDE_MINUTES = 10;

export function timed(list, c) {
  const out = []; let teaching = 0;
  for (const l of list) {
    if (l.guide) { out.push({ ...l, minutes: l.minutes + c.cw * l.words.length + c.cf * (l.forms ?? 0) }); continue; } // reading time, plus its words and forms
    if (!l.order.length && !l.fk?.length) continue;
    let minutes = (l.extra ? 0 : c.c0) + c.cw * l.words.length + c.cf * (l.forms ?? 0) + c.cp * l.patterns.length;
    if (!l.extra) { teaching += 1; if (c.unit && teaching % c.every === 0) minutes += c.unit; }
    out.push({ ...l, minutes });
  }
  return out;
}

// ---- sentences a learner can say (PLANNING-METHOD.md): S = VP x (1 + K) + F
//   VP  verb phrases: for each known pattern with a verb slot, the verbs it takes that the learner can conjugate (a
//       taught form in one of the pack's sentenceForms cells, or a taught sentenceForms paradigm that covers the
//       verb); a frame whose own verb can be conjugated takes every known verb, as an infinitive
//   K   complements: for each known pattern with a noun, adjective, adverb or pronoun slot, the known words it takes
//   F   frames that are sentences with their own verb (a pronoun and a copula + noun), once that verb can be conjugated;
//       and each selfPredicating pattern (method-roles.json), a whole clause with no verb, from the lesson that
//       teaches it (design section 4.6)
// A noun on its own is no sentence: with no verb the learner can conjugate, S counts only F.
// formCell: Map "headword|spelling" -> cell, for every form any order may teach.
export function makeSentences({ U, graph, table, pack, formCell }) {
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  const RT = roles(graph, table);
  const clsOf = (w) => RT.cls(hwById.get(w));
  const isVerb = (w) => hwById.get(w)?.pos === 'verb';
  const selfPredicating = new Set(table.selfPredicating ?? []);
  const sentenceParadigm = new Set(pack.sentenceForms.paradigms);
  const sentenceCell = (c) => pack.sentenceForms.cells.some((p) => c.startsWith(p));
  const presentForms = new Map(); for (const [k, c] of formCell) if (sentenceCell(c)) { const w = k.split('|')[0]; if (!presentForms.has(w)) presentForms.set(w, new Set()); presentForms.get(w).add(k); }
  const PT = new Map();
  for (const [id, p] of U.patterns) {
    if (!p.counted) continue;
    const rp = RT.patterns.get(id);
    const slots = rp.slots ?? new Set();
    const carriers = [...new Set([...p.requires, ...p.anyOf, ...(rp.carriers ?? [])])].filter(isVerb);
    const acc = [...U.accepts.get(id)];
    PT.set(id, { verbSlot: slots.has('V'), carriers, vAcc: acc.filter((w) => clsOf(w) === 'V'), oAcc: acc.filter((w) => clsOf(w) !== 'V') });
  }
  return function sentences(list) {
    const kw = new Set(U.free); const kp = new Set(); const kf = new Set();
    const usable = (v) => kw.has(v) && ([...(presentForms.get(v) ?? [])].some((k) => kf.has(k)) || (hwById.get(v)?.paradigms ?? []).some((q) => sentenceParadigm.has(q) && kp.has(q)));
    const out = [];
    for (const l of list) {
      for (const id of l.order ?? []) { if (U.words.has(id)) kw.add(id); else if (U.patterns.has(id)) kp.add(id); }
      for (const k of l.fk ?? []) kf.add(k);
      const use = new Map(); const u = (v) => { if (!use.has(v)) use.set(v, usable(v)); return use.get(v); };
      let VP = 0; let K = 0; let F = 0;
      for (const id of kp) {
        const t = PT.get(id); if (!t) continue;
        if (selfPredicating.has(id)) { F += t.oAcc.filter((w) => kw.has(w)).length; continue; }
        const carried = t.carriers.length ? t.carriers.some(u) : null;
        if (t.verbSlot) VP += carried === null ? t.vAcc.filter(u).length : (carried ? t.vAcc.filter((v) => kw.has(v)).length : 0);
        const o = t.oAcc.filter((w) => kw.has(w)).length;
        if (carried === null) K += o; else if (carried) F += o;
      }
      out.push({ minutes: l.minutes, reach: VP * (1 + K) + F, VP, K, F, words: kw.size - U.free.size, patterns: [...kp].filter((x) => PT.has(x)).length });
    }
    let t = 0; return out.map((x, i) => ({ ...x, minutes: (t += list[i].minutes ?? 0) }));
  };
}

export const J = (s, H) => { H *= 60; let a = 0; let pt = 0; let pr = 0; for (const x of s) { if (x.minutes >= H) break; a += pr * (x.minutes - pt); pt = x.minutes; pr = x.reach; } return (a + pr * (H - pt)) / H; };

// ---- outside baselines, same items, same costs, same lesson caps (PACK_SPELLINGS spellings, PACK_PATTERNS patterns)
//   Both start from speed.mjs textbookOrder: level by level (A1, A2, B1), words by frequency inside a level, the
//   level's patterns spread among them. A pattern moves only when the source names that grammar item at a unit; it
//   goes to that unit's share of its level's words, its needs first. Every other pattern keeps its textbook place.
//   The pack's baselines/book.json and app.json give each move: pattern, level, unit of the level's units, and the
//   source's words for it.
//   A baseline may also list its words (`words`: { id, level, unit, quote, at }, in the source's order), from the
//   source's own word lists. Then each listed word of the item set goes to the first unit that lists it, in the
//   list's order, ahead of the level's other words, which keep their frequency order; and a moved pattern goes after
//   the words of its unit, the place the share rule gives it. With no `words`, the order is as before.
export const movesOf = (b) => b.moves.map((m) => [m.pattern, LEVELS.indexOf(m.level), m.unit / b.levels[m.level].units]);
export const wordMovesOf = (b) => (b.words ?? []).map((m) => [m.id, LEVELS.indexOf(m.level), m.unit / b.levels[m.level].units]);

export function placedOrder(U, moves, wordMoves = []) {
  const listed = new Map(); for (const [id, lv, f] of wordMoves) if (U.words.has(id) && !listed.has(id)) listed.set(id, { lv, f, i: listed.size });
  if (listed.size) {
    // Listed words first in their level, in the list's order: a weight above every frequency weight, falling with place.
    const top = Math.max(0, ...[...U.words.values()].map((w) => w.z)) + 1;
    U = { ...U, words: new Map([...U.words].map(([id, w]) => { const m = listed.get(id); return [id, m ? { ...w, level: m.lv, z: top + listed.size - m.i } : w]; })) };
  }
  const tb = textbookOrder(U); const movedP = new Map(moves.filter(([p]) => U.patterns.has(p)).map(([p, lv, f]) => [p, [lv, f]]));
  const lvWords = (lv) => tb.filter((id) => U.words.get(id)?.level === lv);
  // With word lists, a pattern at share f goes before the first word of its level that no unit up to f lists.
  const anchorOf = (ws, f) => (listed.size ? ws.find((id) => !(listed.get(id)?.f <= f + 1e-9)) ?? ws.at(-1) : ws[Math.min(ws.length - 1, Math.round(f * ws.length))]);
  const slot = new Map(); for (const [p, [lv, f]] of movedP) { const ws = lvWords(lv); const anchor = anchorOf(ws, f); if (!slot.has(anchor)) slot.set(anchor, []); slot.get(anchor).push(p); }
  const seq = []; const done = new Set();
  const put = (id) => { if (done.has(id)) return; const p = U.patterns.get(id); if (p) for (const n of p.needs) if (U.patterns.has(n)) put(n); done.add(id); seq.push(id); };
  for (const id of tb) { for (const p of slot.get(id) ?? []) put(p); if (movedP.has(id) && !done.has(id)) continue; put(id); }
  for (const p of movedP.keys()) put(p);
  return seq;
}

// A verb's sentence forms come with the verb; its other forms come with their tense's pattern (formPattern(cell)).
// regByWord: forms charged with their headword (Map headword -> keys); loose: [share of the order, key] for forms
// taught at that share of the order whatever its items. Neither baseline gets guide time.
export function baselineLessons(seq, { U, formsOf, formCell, formPattern, regByWord = new Map(), loose = [] }) {
  const later = new Map(); // tense pattern -> form keys waiting for it
  const known = new Set();
  const attach = new Map(); // item -> form keys taught with it
  const add = (id, k) => { if (!attach.has(id)) attach.set(id, []); attach.get(id).push(k); };
  for (const id of seq) {
    known.add(id);
    if (U.words.has(id)) {
      for (const [sfc] of formsOf.get(id) ?? []) { const k = `${id}|${sfc}`; const t = formPattern(formCell.get(k) ?? ''); if (t && U.patterns.has(t) && !known.has(t)) { if (!later.has(t)) later.set(t, []); later.get(t).push(k); } else add(id, k); }
      for (const k of regByWord.get(id) ?? []) add(id, k);
    } else for (const k of later.get(id) ?? []) add(id, k);
  }
  const lz = [...loose].sort((a, b) => a[0] - b[0]);
  const out = []; let cur = null; let li = 0;
  const open = () => { cur = { words: [], patterns: [], order: [], fk: [], extra: false }; out.push(cur); };
  const room = () => PACK_SPELLINGS - cur.words.length - cur.fk.length;
  const pushForms = (ks) => { for (const k of ks) { if (!cur || room() < 1) open(); cur.fk.push(k); } };
  seq.forEach((id, i) => {
    while (li < lz.length && lz[li][0] <= i / seq.length) pushForms([lz[li++][1]]);
    const ks = attach.get(id) ?? [];
    if (U.words.has(id)) { if (!cur || room() < Math.min(PACK_SPELLINGS, 1 + ks.length)) open(); cur.words.push(id); cur.order.push(id); pushForms(ks); }
    else if (U.patterns.has(id)) { if (!cur || cur.patterns.length >= PACK_PATTERNS) open(); cur.patterns.push(id); cur.order.push(id); pushForms(ks); }
  });
  pushForms(lz.slice(li).map((x) => x[1]));
  return out.map((l) => ({ ...l, forms: l.fk.length, unit: 'base', key: 'base' }));
}
