// Acceptance run for a planned unit of any language (PLANNING-METHOD.md, "The goal, and how a plan is scored").
//   node scripts/plan/accept/accept.mjs <lang> <order.json> <unit N> [--repo <root>] [--cf 0] [--no-hold] [--why]
//        [--series [hours]] [--lessons]
//   --series prints S every 2.5 study hours (every 10 past 40 hours). --lessons prints each lesson of the order: its
//   kind, the words, forms and patterns it is charged, its first-pass minutes and the minutes the run charges.
//   --why prints each order problem the plan has and today's course lacks, and the lesson of each pattern the pack's
//   whyPatterns lists. --repo: the repository whose pack and course are read (default: the one this file is in).
//   Exit 0 PASS, 1 FAIL, 2 bad input (no such pack, a malformed pack file, a missing or changed frequency file).
// order.json: { lessons: [{ unit, lesson, title, kind?, extra, spellings: "a, b (c), ..." | [..], patterns: [ids],
//   readingOf }], guidesAfter, defer }. A guide (kind "guide", or a title that starts with "Guide") may also carry
//   gathers: [ids] and rule: "..." (see guides.mjs).
// Units 1..N come from order.json; Units N+1.. are today's course, less what the order moved earlier.
// Every order pays cf per spelled form (default cf = cw). Words the order carries over and the outside orders are
// packed 12 spellings to a lesson, forms counted. The order's own lessons are held to the five-day first pass.
// A guide costs its 10 reading minutes, plus cw for each word and cf for each form it lists. It teaches what it lists,
// and a pattern it gathers counts from the guide's place when no earlier lesson lists it.
// Orders are scored by S, the sentences a learner can say (see sentences()), and compared with today's course.
// Everything about the language comes from its pack (pack.mjs): the spelling reader (resolve.mjs), the row prefixes,
// which forms let a verb head a sentence, which tense pattern a form waits for, and the two outside baselines.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { violations, valueAt, textbookOrder, LEVELS } from '../speed.mjs';
import { roles, readRoles } from '../method-score.mjs';
import { build } from './base.mjs';
import { isGuide } from './guides.mjs';
import { PackError } from './pack.mjs';
import { makeResolver } from './resolve.mjs';

export const REPO_ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
// Method constants: the lesson size the run packs carried words and outside orders into (spellings, forms counted,
// and patterns), and the reading minutes of a guide.
const PACK_SPELLINGS = 12;
const PACK_PATTERNS = 2;
const GUIDE_MINUTES = 10;

/**
 * One acceptance run. order: the parsed order file; orderFile: its name as the header prints it; N: the unit; args:
 * the flags. Returns { lines, ok }: the lines the command prints, and whether the unit passes.
 */
export async function runAccept({ repoRoot = REPO_ROOT, lang, order, orderFile, N, args = [] }) {
  const flag = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
  const noHold = args.includes('--no-hold');
  const { U, ours, cost: base, graph, plan, taughtAt, fitRows, firstPass, fiveDay, locked, pack, frequency } = await build({ repoRoot, lang });
  const R = makeResolver({ graph, pack });
  const { norm, spellings } = R;
  const resolve = R.word;
  const cf = flag('--cf', null) === null ? base.cw : Number(flag('--cf'));
  const unitNo = (u) => Number(String(u).replace(/\D/g, ''));
  const LAST = Math.max(0, ...ours.filter((m) => unitNo(m.unit) <= N).map((m) => m.position));
  const print = [];

  // ---- forms: spelled forms of taught headwords that the course teaches (surface differs from the lemma)
  const formNode = new Map((graph.forms ?? []).map((f) => [f.id, f]));
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  const formsOf = new Map(); // headword -> Map(surface -> today's position); Reference and cognate words too: every form is a word
  const formCell = new Map(); // "headword|surface" -> cell
  for (const [id, pos] of taughtAt) {
    const f = formNode.get(id);
    if (!f || !(U.words.has(f.of) || U.free.has(f.of))) continue;
    const sfc = norm(f.surface ?? '');
    if (!sfc || sfc === norm(hwById.get(f.of).lemma)) continue;
    formCell.set(`${f.of}|${sfc}`, f.cell ?? '');
    if (!formsOf.has(f.of)) formsOf.set(f.of, new Map());
    const m = formsOf.get(f.of);
    if (!m.has(sfc) || pos < m.get(sfc)) m.set(sfc, pos);
  }

  // ---- regular forms are words too: charged where a vocabulary table lists them, in every order. A row's leading
  // prefix (the pack's rowPrefixes) is taken off first.
  const regularKey = (s0) => { const s = R.strip(s0); const k = s; const r = resolve(s); if (!r || !r.isForm) return []; return r.ids.filter((w) => (U.words.has(w) || U.free.has(w)) && !formsOf.get(w)?.has(k) && k !== norm(hwById.get(w).lemma)).map((w) => `${w}|${k}`); };
  const todayRegular = new Map(); // position -> keys, each charged once, where first listed
  const seenRegular = new Set();
  for (const m of ours) {
    let json = null; try { json = JSON.parse(readFileSync(join(pack.paths.modules, `${m.key}.json`), 'utf8')); } catch { continue; }
    const ks = [...new Set((json.vocabulary ?? []).flatMap((v) => (v[lang] ? regularKey(v[lang]) : [])))].filter((k) => !seenRegular.has(k));
    for (const k of ks) seenRegular.add(k);
    if (ks.length) todayRegular.set(m.position, ks);
  }

  // ---- the order's Units 1..N. A spelling, or a part of one, the graph cannot read is listed under "not in the graph".
  const mine = order.lessons.filter((l) => l.unit <= N);
  const placed = new Map(); const formAt = new Map(); const outOfGraph = [];
  const extraForms = new Map(); // regular forms the order lists: charged to the order alone
  const listed = []; const verbLesson = []; // per lesson: how many spellings it lists, and whether it lists two or more forms of one verb
  mine.forEach((l, i) => {
    const sp = spellings(l.spellings);
    listed[i] = sp.length; verbLesson[i] = false; const verbForms = new Map();
    for (const x of sp.flatMap(regularKey)) { if (!extraForms.has(i)) extraForms.set(i, []); if (!extraForms.get(i).includes(x)) extraForms.get(i).push(x); }
    for (const s of sp) {
      const r = R.read(s);
      if (!r) { outOfGraph.push(`${l.unit}.${l.lesson} ${s}`); continue; }
      if (r.unread.length) outOfGraph.push(`${l.unit}.${l.lesson} ${s} (${r.unread.join(', ')})`);
      if (r.isForm) for (const w of r.ids) if (hwById.get(w)?.pos === 'verb') { verbForms.set(w, (verbForms.get(w) ?? 0) + 1); if (verbForms.get(w) > 1) verbLesson[i] = true; }
      for (const w of r.ids) {
        const k = norm(s);
        if (U.free.has(w)) {
          if (formsOf.get(w)?.has(k) && !formAt.has(`${w}|${k}`)) formAt.set(`${w}|${k}`, i);
          continue;
        }
        if (!U.words.has(w)) continue;
        if (!placed.has(w)) placed.set(w, i);

        if (formsOf.get(w)?.has(k) && !formAt.has(`${w}|${k}`)) formAt.set(`${w}|${k}`, i);
      }
    }
  });
  const readingIdx = new Map(mine.map((l, i) => [l.readingOf, i]).filter(([k]) => k));
  const leftOver = [];
  for (const m of ours.filter((x) => x.position <= LAST)) for (const w of m.words) if (!placed.has(w)) { if (m.kind === 'reading' && readingIdx.has(m.key)) placed.set(w, readingIdx.get(m.key)); else leftOver.push(w); }
  const addIds = new Set(Object.values(plan.additions ?? {}).flat().map((x) => x.id));
  const held = new Set(noHold ? [] : leftOver.filter((w) => addIds.has(w)));
  // order.defer: { lemma: moduleKey } sends a word of today's Units 1..N the order does not place to a later module of today's
  // course, where it is taught and paid for (a slang word to the slang guide). Every other unplaced word is taught at the start of Unit N+1.
  const deferTo = new Map(); // headword -> module key
  for (const [lemma, key] of Object.entries(order.defer ?? {})) {
    const m = ours.find((x) => x.key === key);
    if (!m || m.position <= LAST) throw new PackError(`defer ${lemma}: ${key} is not a module after Unit ${N}`);
    for (const w of leftOver) if (norm(U.words.get(w).lemma) === norm(lemma)) deferTo.set(w, key);
  }
  const dropped = leftOver.filter((w) => !held.has(w) && !deferTo.has(w));

  // lesson objects: words, forms (count), patterns, extra, unit
  const L = (unit, key, words, patterns, extra, fk = []) => ({ unit, key, words, patterns, order: [...words, ...patterns], extra, fk, forms: fk.length });
  // Every form is charged once, in the lesson that teaches it: where the order lists it; else, for a headword the order
  // places, with the headword when today's course teaches the form in Units 1..N; else where today's course teaches it.
  const formList = [];
  for (const [w, m] of formsOf) for (const [sfc, pos] of m) formList.push({ w, s: sfc, pos, key: `${w}|${sfc}` });
  const chargedHead = new Map();
  for (const [k, i] of formAt) chargedHead.set(k, i);
  for (const f of formList) if (!chargedHead.has(f.key) && placed.has(f.w) && f.pos <= LAST) chargedHead.set(f.key, placed.get(f.w));
  // A guide stays a guide whatever it lists: it costs its reading time (timed() adds cw a word and cf a form),
  // it is no teaching lesson, and it teaches its words, forms and patterns from its place. A pattern it gathers counts
  // from the guide when no earlier lesson of the order lists it; one an earlier lesson lists is known already.
  const listedBefore = new Set();
  const head = mine.map((l, i) => {
    const words = [...placed].filter(([, j]) => j === i).map(([w]) => w);
    const fk = [...chargedHead].filter(([, j]) => j === i).map(([k]) => k).concat(extraForms.get(i) ?? []);
    const own = l.patterns ?? [];
    const gathered = isGuide(l) ? (l.gathers ?? []).filter((p) => !listedBefore.has(p) && !own.includes(p)) : [];
    for (const p of [...own, ...gathered]) listedBefore.add(p);
    if (isGuide(l)) return { ...L(`unit${l.unit}`, `o-${l.unit}.${l.lesson}`, words, [...own, ...gathered], true, fk), guide: true, minutes: GUIDE_MINUTES };
    return L(`unit${l.unit}`, `o-${l.unit}.${l.lesson}`, words, own, !!l.extra, fk);
  });
  // Size: no lesson of the order takes more than the five-day first pass. First-pass minutes come from the course's time
  // model for a lesson written to its recipe (base.mjs firstPass): one vocabulary row for each spelling the lesson lists,
  // every form counted, one concept card for each pattern, and the Verb forms step when it lists two or more forms of one
  // verb. These are not the fitted study minutes that S and J are timed with (first pass plus review). The warm-up is
  // kept as written. A lesson of a locked unit (plan-state file) is reported and never fails the check, since it cannot
  // change. A guide is held to the same limit on the minutes it is charged.
  const firstPassOf = (h, i) => (h.guide ? h.minutes + base.cw * h.words.length + cf * h.forms : firstPass(listed[i], h.patterns.length, verbLesson[i]));
  const overTime = []; const overLocked = []; let longest = { at: 'none', minutes: 0 };
  head.forEach((h, i) => {
    const l = mine[i];
    if ((h.extra && !h.guide) || (l.unit === 1 && l.lesson === 1)) return;
    const m = firstPassOf(h, i);
    if (!h.guide && !locked.includes(l.unit) && m > longest.minutes) longest = { at: `${l.unit}.${l.lesson}`, minutes: m };
    if (m > fiveDay) (locked.includes(l.unit) ? overLocked : overTime).push(`${l.unit}.${l.lesson} ${h.guide ? 'guide ' : ''}${Math.round(m)} min`);
  });
  const earlyForms = (w) => formList.filter((f) => f.w === w && f.pos <= LAST && !chargedHead.has(f.key)).map((f) => f.key);
  const packIds = (ids, unit, tag, fn = earlyForms) => {
    const out = []; let cur = null; let slots = 0;
    for (const w of ids) { const ks = fn(w); const need = 1 + ks.length; if (!cur || slots + need > PACK_SPELLINGS) { cur = L(unit, `${tag}-${out.length}`, [], [], false); out.push(cur); slots = 0; } cur.words.push(w); cur.order.push(w); cur.fk.push(...ks); cur.forms = cur.fk.length; slots += need; }
    return out;
  };
  // forms of Reference and cognate words that today teaches in Units 1..N and the order does not list: taught at the start of Unit N+1
  const freeLeft = formList.filter((f) => U.free.has(f.w) && f.pos <= LAST && !chargedHead.has(f.key)).map((f) => f.key);
  const freeForms = []; for (let i = 0; i < freeLeft.length; i += PACK_SPELLINGS) freeForms.push(L(`unit${N + 1}`, `free-forms-${i}`, [], [], false, freeLeft.slice(i, i + PACK_SPELLINGS)));
  const hold = packIds([...held], `unit${N + 1}`, 'hold');
  const holdDropped = packIds(dropped, `unit${N + 1}`, 'later'); // words of today's Units 1..N the order does not place: they still have to be taught
  const moved = new Set(placed.keys());
  const formsAtPos = (pos, skip) => formList.filter((f) => f.pos === pos && !skip(f)).map((f) => f.key);
  const planRegular = new Set([...extraForms.values()].flat());
  const tail = ours.filter((m) => m.position > LAST).map((m) => { const words = [...m.words.filter((w) => !moved.has(w)), ...[...deferTo].filter(([, k]) => k === m.key).map(([w]) => w)]; return L(m.unit, m.key, words, m.patterns, !['lesson', 'guide'].includes(m.kind), [...formsAtPos(m.position, (f) => chargedHead.has(f.key)), ...(todayRegular.get(m.position) ?? []).filter((k) => !planRegular.has(k))]); });
  const firstNext = tail.findIndex((l) => unitNo(l.unit) === N + 1);
  const planned = [...head, ...tail.slice(0, firstNext), ...hold, ...holdDropped, ...freeForms, ...tail.slice(firstNext)];
  // today, with the same held additions in the same place (their early forms go with them)
  const todayLesson = (m, words) => L(m.unit, m.key, words, m.patterns, !['lesson', 'guide'].includes(m.kind), [...formsAtPos(m.position, (f) => held.has(f.w) && f.pos <= LAST), ...(todayRegular.get(m.position) ?? [])]);
  const todayHead = ours.filter((m) => m.position <= LAST).map((m) => todayLesson(m, m.words.filter((w) => !held.has(w))));
  const todayHold = packIds([...held], `unit${N + 1}`, 'hold', (w) => formList.filter((f) => f.w === w && f.pos <= LAST).map((f) => f.key));
  const todayTail = ours.filter((m) => m.position > LAST).map((m) => todayLesson(m, m.words));
  const todayFull = [...todayHead, ...todayHold, ...todayTail];

  // near-cognate guides
  const GA = new Map();
  for (const g of plan.cognate_guides ?? []) {
    const to = order.guidesAfter?.[g.after]; const k = to && Number(to.split('.')[0]) <= N ? `o-${to}` : g.after;
    const kt = g.after;
    for (const [map, key] of [[GA, k], [GA, `T:${kt}`]]) { if (!map.has(key)) map.set(key, []); map.get(key).push({ words: [], patterns: [], order: [], minutes: g.minutes ?? GUIDE_MINUTES, families: g.families, extra: true, guide: true }); }
  }
  const withGuides = (list, today = false) => list.flatMap((l) => [l, ...((today ? GA.get(`T:${l.key}`) : GA.get(l.key)) ?? [])]);

  // ---- cost and simulation (forms charged), overhead every e teaching lessons
  function timed(list, c) {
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
  //   F   frames that are sentences with their own verb (a pronoun and a copula + noun), once that verb can be conjugated
  // A noun on its own is no sentence: with no verb the learner can conjugate, S counts only F.
  const RT = roles(graph, readRoles(repoRoot, lang));
  const clsOf = (w) => RT.cls(hwById.get(w));
  const isVerb = (w) => hwById.get(w)?.pos === 'verb';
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
  function sentences(list) {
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
        const carried = t.carriers.length ? t.carriers.some(u) : null;
        if (t.verbSlot) VP += carried === null ? t.vAcc.filter(u).length : (carried ? t.vAcc.filter((v) => kw.has(v)).length : 0);
        const o = t.oAcc.filter((w) => kw.has(w)).length;
        if (carried === null) K += o; else if (carried) F += o;
      }
      out.push({ minutes: l.minutes, reach: VP * (1 + K) + F, VP, K, F, words: kw.size - U.free.size, patterns: [...kp].filter((x) => PT.has(x)).length });
    }
    let t = 0; return out.map((x, i) => ({ ...x, minutes: (t += list[i].minutes ?? 0) }));
  }
  const J = (s, H) => { H *= 60; let a = 0; let pt = 0; let pr = 0; for (const x of s) { if (x.minutes >= H) break; a += pr * (x.minutes - pt); pt = x.minutes; pr = x.reach; } return (a + pr * (H - pt)) / H; };
  // ---- outside baselines, same items, same costs, same lesson caps (PACK_SPELLINGS spellings, PACK_PATTERNS patterns)
  //   Both start from speed.mjs textbookOrder: level by level (A1, A2, B1), words by frequency inside a level, the
  //   level's patterns spread among them. A pattern moves only when the source names that grammar item at a unit; it
  //   goes to that unit's share of its level's words, its needs first. Every other pattern keeps its textbook place.
  //   The pack's baselines/book.json and app.json give each move: pattern, level, unit of the level's units, and the
  //   source's words for it.
  // A verb's sentence forms come with the verb; its other forms come with their tense's pattern (the pack's
  // formPatterns). Forms of Reference and cognate words, and regular forms today's tables list, come at the same share
  // of the order as in today's course. Neither baseline gets guide time (the plan and today do), which favours them.
  const formPattern = (cell) => { const p = cell.split('.')[0]; return Object.hasOwn(pack.formPatterns, p) ? pack.formPatterns[p] : undefined; };
  const movesOf = (b) => b.moves.map((m) => [m.pattern, LEVELS.indexOf(m.level), m.unit / b.levels[m.level].units]);
  const BOOK = movesOf(pack.baselines.book);
  const APP = movesOf(pack.baselines.app);
  const missingIds = [...new Set([...BOOK, ...APP].map(([p]) => p))].filter((p) => !U.patterns.has(p));
  if (missingIds.length) throw new PackError(`baseline pattern ids not in the graph: ${missingIds.join(', ')}`);
  function placedOrder(moves) {
    const tb = textbookOrder(U); const movedP = new Map(moves.filter(([p]) => U.patterns.has(p)).map(([p, lv, f]) => [p, [lv, f]]));
    const lvWords = (lv) => tb.filter((id) => U.words.get(id)?.level === lv);
    const slot = new Map(); for (const [p, [lv, f]] of movedP) { const ws = lvWords(lv); const anchor = ws[Math.min(ws.length - 1, Math.round(f * ws.length))]; if (!slot.has(anchor)) slot.set(anchor, []); slot.get(anchor).push(p); }
    const seq = []; const done = new Set();
    const put = (id) => { if (done.has(id)) return; const p = U.patterns.get(id); if (p) for (const n of p.needs) if (U.patterns.has(n)) put(n); done.add(id); seq.push(id); };
    for (const id of tb) { for (const p of slot.get(id) ?? []) put(p); if (movedP.has(id) && !done.has(id)) continue; put(id); }
    for (const p of movedP.keys()) put(p);
    return seq;
  }
  const maxPos = Math.max(...ours.map((m) => m.position));
  function baseline(seq) {
    const later = new Map(); // tense pattern -> form keys waiting for it
    const known = new Set();
    const attach = new Map(); // item -> form keys taught with it
    const add = (id, k) => { if (!attach.has(id)) attach.set(id, []); attach.get(id).push(k); };
    const regByWord = new Map(); for (const ks of todayRegular.values()) for (const k of ks) { const w = k.split('|')[0]; if (!regByWord.has(w)) regByWord.set(w, []); regByWord.get(w).push(k); }
    const loose = []; // [share, key]
    for (const f of formList) if (U.free.has(f.w)) loose.push([f.pos / maxPos, f.key]);
    for (const [pos, ks] of todayRegular) for (const k of ks) if (!U.words.has(k.split('|')[0])) loose.push([pos / maxPos, k]);
    for (const id of seq) {
      known.add(id);
      if (U.words.has(id)) {
        for (const [sfc] of formsOf.get(id) ?? []) { const k = `${id}|${sfc}`; const t = formPattern(formCell.get(k) ?? ''); if (t && U.patterns.has(t) && !known.has(t)) { if (!later.has(t)) later.set(t, []); later.get(t).push(k); } else add(id, k); }
        for (const k of regByWord.get(id) ?? []) add(id, k);
      } else for (const k of later.get(id) ?? []) add(id, k);
    }
    loose.sort((a, b) => a[0] - b[0]);
    const out = []; let cur = null; let li = 0;
    const open = () => { cur = { words: [], patterns: [], order: [], fk: [], extra: false }; out.push(cur); };
    const room = () => PACK_SPELLINGS - cur.words.length - cur.fk.length;
    const pushForms = (ks) => { for (const k of ks) { if (!cur || room() < 1) open(); cur.fk.push(k); } };
    seq.forEach((id, i) => {
      while (li < loose.length && loose[li][0] <= i / seq.length) pushForms([loose[li++][1]]);
      const ks = attach.get(id) ?? [];
      if (U.words.has(id)) { if (!cur || room() < Math.min(PACK_SPELLINGS, 1 + ks.length)) open(); cur.words.push(id); cur.order.push(id); pushForms(ks); }
      else if (U.patterns.has(id)) { if (!cur || cur.patterns.length >= PACK_PATTERNS) open(); cur.patterns.push(id); cur.order.push(id); pushForms(ks); }
    });
    pushForms(loose.slice(li).map((x) => x[1]));
    return out.map((l) => ({ ...l, forms: l.fk.length, unit: 'base', key: 'base' }));
  }
  const BASE = { book: baseline(placedOrder(BOOK)), app: baseline(placedOrder(APP)) };
  // The app order is printed under the name the record has always used for it.
  const NAMES = { plan: 'plan', today: 'today', book: 'book', app: pack.baselines.app.label ?? 'app' };
  function measure(c) {
    const orders = { today: withGuides(todayFull, true), plan: withGuides(planned), ...BASE };
    const timedO = Object.fromEntries(Object.entries(orders).map(([k, l]) => [k, timed(l, c)]));
    const series = Object.fromEntries(Object.entries(timedO).map(([k, l]) => [k, sentences(l)]));
    return { orders, timedO, series };
  }
  const cost = { ...base, cf };
  const M = measure(cost);
  const endOf = (k, u) => { const list = M.timedO[k]; const i = list.findLastIndex((l) => unitNo(l.unit) === u); return i < 0 ? null : M.series[k][i]; };
  const at25 = (k) => ['patterns', 'reach', 'words'].map((f) => valueAt(M.series[k], 'minutes', 1500, f)).join(' / ');
  const zero = { minutes: 1500, patterns: 0, reach: 0, words: 0, VP: 0, K: 0, F: 0 };
  const pEnd = endOf('plan', N) ?? zero; const tEnd = endOf('today', N) ?? zero;
  const Jw = (k, h) => J(M.series[k], h);
  const window = pEnd.minutes / 60;

  // sensitivity: fixed lesson cost dropped (refit through the origin), and no unit overhead
  const thru = (() => { const r = fitRows; const a = r.reduce((s, x) => s + x.words * x.words, 0), b = r.reduce((s, x) => s + x.words * x.patterns, 0), c = r.reduce((s, x) => s + x.patterns * x.patterns, 0), d = r.reduce((s, x) => s + x.words * x.minutes, 0), e = r.reduce((s, x) => s + x.patterns * x.minutes, 0); const det = a * c - b * b; return { cw: (d * c - b * e) / det, cp: (a * e - b * d) / det }; })();
  const variants = [
    ['as fitted', cost],
    ['no fixed lesson cost', { ...cost, c0: 0, cw: Math.max(0, thru.cw), cf: Math.max(0, thru.cw), cp: Math.max(0, thru.cp) }],
    ['no reading, practice, exam time', { ...cost, unit: 0 }],
    ['forms free (cf = 0)', { ...cost, cf: 0 }],
  ];
  const sens = variants.map(([name, c]) => { const m = measure(c); const s = m.series; const pe = (() => { const i = m.timedO.plan.findLastIndex((l) => unitNo(l.unit) === N); return s.plan[i] ?? zero; })(); const w = pe.minutes / 60; return { name, window: w, plan: J(s.plan, w), today: J(s.today, w), faster: J(s.plan, w) > J(s.today, w) }; });

  const viol = { today: violations(M.orders.today.filter((l) => l.order), U).length, plan: violations(M.orders.plan.filter((l) => l.order), U).length };
  const checks = [
    [`J over the first ${window.toFixed(1)} h (to the end of Unit ${N}) beats today`, Jw('plan', window) > Jw('today', window), `${Jw('plan', window).toFixed(0)} vs ${Jw('today', window).toFixed(0)}`],
    ...[50, 100].map((h) => (window >= h
      ? [`J over the first ${h} h beats today`, Jw('plan', h) > Jw('today', h), `${Jw('plan', h).toFixed(0)} vs ${Jw('today', h).toFixed(0)}`]
      : [`J over the first ${h} h (judged once the plan reaches ${h} h)`, true, `not yet: plan ends at ${window.toFixed(1)} h`])),
    ['every sensitivity variant faster', sens.every((x) => x.faster), sens.map((x) => `${x.name}: ${x.faster ? 'faster' : 'SLOWER'}`).join('; ')],
    [`no lesson over ${fiveDay} first-pass minutes`, overTime.length === 0, `${overTime.join(', ') || (longest.minutes ? `none (longest ${longest.at}, ${longest.minutes} min)` : 'none')}${overLocked.length ? `; in locked units, reported only: ${overLocked.join(', ')}` : ''}`],
    ['order problems not above today', viol.plan <= viol.today, `${viol.plan} vs ${viol.today}`],
    ['every listed word in the graph', outOfGraph.length === 0, `${outOfGraph.length} not found`],
  ];
  const ok = checks.every((c) => c[1]);
  const out = print;
  out.push(`ACCEPTANCE Unit ${N}: ${ok ? 'PASS' : 'FAIL'}   (${orderFile}; cf = ${cf.toFixed(2)}; c0 ${cost.c0.toFixed(1)}, cw ${cost.cw.toFixed(2)}, cp ${cost.cp.toFixed(2)}, ${cost.unit.toFixed(1)} min every ${cost.every})`);
  for (const [name, pass, detail] of checks) out.push(`  ${pass ? 'pass' : 'FAIL'}  ${name}: ${detail}`);
  out.push('', `end of Unit ${N}: plan ${(pEnd.minutes / 60).toFixed(1)} h, ${pEnd.patterns} patterns, S ${pEnd.reach}, ${pEnd.words} words | today ${(tEnd.minutes / 60).toFixed(1)} h, ${tEnd.patterns} patterns, S ${tEnd.reach}, ${tEnd.words} words`);
  out.push(`at the end of Unit ${N}: plan VP ${pEnd.VP}, K ${pEnd.K}, F ${pEnd.F} | today VP ${tEnd.VP}, K ${tEnd.K}, F ${tEnd.F}`);
  const teach = (k) => M.timedO[k].filter((l) => !l.extra && l.unit && unitNo(l.unit) <= N);
  const eta = (ls) => { const xs = ls.map((l) => l.words.length / Math.max(1, PACK_SPELLINGS - Math.min(PACK_SPELLINGS - 1, l.forms))); return xs.reduce((s, x) => s + x, 0) / (xs.length || 1); };
  out.push(`Units 1-${N}: plan ${teach('plan').length} lessons, ${teach('plan').reduce((s, l) => s + l.words.length, 0)} new headwords, mean fill η ${eta(teach('plan')).toFixed(2)} | today ${teach('today').length} lessons, ${teach('today').reduce((s, l) => s + l.words.length, 0)} headwords, η ${eta(teach('today')).toFixed(2)}`);
  out.push(`held equally in both: ${held.size} plan additions; words of today's Units 1-${N} the order does not place, taught at the start of Unit ${N + 1}: ${dropped.length} (${dropped.map((w) => U.words.get(w).lemma).join(', ')}); sent to later modules: ${deferTo.size}; forms of Reference and cognate words moved there: ${freeLeft.length}`);
  if (outOfGraph.length) out.push(`not in the graph: ${outOfGraph.join('; ')}`);
  out.push(`at 25 h (patterns / S / words): today ${at25('today')} | plan ${at25('plan')}`);
  const cmpH = [window, 50, 100];
  const KEYS = ['plan', 'today', 'book', 'app'];
  out.push(`J against outside orders (same items and costs), over ${cmpH.map((h) => `${h.toFixed(1)} h`).join(' / ')}:`);
  for (const k of KEYS) out.push(`  ${NAMES[k].padEnd(8)} ${cmpH.map((h) => Jw(k, h).toFixed(0)).join(' / ')}   plan ÷ this: ${cmpH.map((h) => (Jw('plan', h) / Jw(k, h)).toFixed(2)).join(' / ')}`);
  out.push(`  words taught at ${cmpH.map((h) => `${h.toFixed(1)} h`).join(' / ')}: ${KEYS.map((k) => `${NAMES[k]} ${cmpH.map((h) => valueAt(M.series[k], 'minutes', h * 60, 'words')).join('/')}`).join('; ')}`);
  out.push(`frequency file: ${frequency.sha256 ? `sha256 ${frequency.sha256}${frequency.pinned ? ', as pinned' : ', no pin'}` : 'none'}`);
  if (args.includes('--why')) {
    const a = new Set(violations(M.orders.today.filter((l) => l.order), U));
    for (const v of violations(M.orders.plan.filter((l) => l.order), U)) if (!a.has(v)) out.push(`NEW ORDER PROBLEM ${v}`);
    const lessonOf = (id) => M.orders.plan.findIndex((l) => l.order?.includes(id));
    for (const id of pack.whyPatterns ?? []) out.push(`${id} ${M.orders.plan[lessonOf(id)]?.key}`);
  }
  if (args.includes('--lessons')) { // each lesson of the order: kind, what it is charged, first-pass minutes, charged minutes
    const charged = new Map(M.timedO.plan.map((l) => [l.key, l.minutes]));
    out.push('\nlessons of the order (unit.lesson, kind, words, forms and patterns charged, first-pass minutes, charged study minutes, spellings listed):');
    head.forEach((h, i) => {
      const l = mine[i]; const kind = h.guide ? 'guide' : h.extra ? 'extra' : 'lesson';
      const fp = kind === 'extra' ? '-' : Math.round(firstPassOf(h, i) * 10) / 10; const min = charged.get(h.key);
      out.push(`lesson\t${l.unit}.${l.lesson}\t${kind}\tW ${h.words.length}\tF ${h.forms}\tP ${h.patterns.length}\tfirst pass ${fp}\tcharged ${min === undefined ? '-' : min.toFixed(1)}\tlisted ${listed[i]}${verbLesson[i] ? ' verb' : ''}`);
    });
  }
  if (args.includes('--series')) { // S at every 2.5 study hours
    const to = Number(args[args.indexOf('--series') + 1]) || 40; const step = to > 40 ? 10 : 2.5; const hs = Array.from({ length: Math.round(to / step) }, (_, i) => step * (i + 1));
    out.push(`\nS by study hours: ${hs.join(' ')}`);
    for (const k of ['today', 'plan', 'book', 'app']) out.push(`  ${NAMES[k].padEnd(8)} ${hs.map((h) => valueAt(M.series[k], 'minutes', h * 60, 'reach')).join(' ')}`);
  }
  return { lines: print, ok };
}

// ---- the command
export async function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? REPO_ROOT);
  const [lang, orderFile, unitArg] = argv;
  const N = Number(unitArg);
  if (!lang || !orderFile || !Number.isInteger(N) || N < 1) { process.stderr.write('usage: node scripts/plan/accept/accept.mjs <lang> <order.json> <unit N> [--repo <root>] [--cf n] [--no-hold] [--why] [--series [h]] [--lessons]\n'); return 2; }
  let order;
  try { order = JSON.parse(readFileSync(orderFile, 'utf8')); } catch (e) { process.stderr.write(`${orderFile}: ${e.message}\n`); return 2; }
  try {
    const { lines, ok } = await runAccept({ repoRoot, lang, order, orderFile, N, args: argv.slice(3) });
    process.stdout.write(lines.map((l) => `${l}\n`).join(''));
    return ok ? 0 : 1;
  } catch (e) {
    if (e instanceof PackError) { process.stderr.write(`${e.message}\n`); return 2; }
    throw e;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
