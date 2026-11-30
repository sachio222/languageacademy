// The acceptance run for a language with no written course to compare with (design section 4.8). accept.mjs runs it
// when the pack's settings.json says acceptance.reference "book".
//
//   Reference   the pack's textbook order (baselines/book.json, placed by score.mjs placedOrder). A unit passes when J
//               for the plan is higher than J for the book order to the unit's end, and over 50 and 100 hours once
//               reached, under the same four cost variants the course mode uses. The app order and the plain
//               level-by-level order are printed beside it.
//   Item set    the pack's core lists through the order's targetLevel (A1 when the order names none), every item any
//               lesson of the order file lists, and what those patterns need. Items after Unit N follow the
//               level-by-level order in every compared order, so they never help one side.
//   Known       the cognates of the language pair (curriculum-graph/pairs/<native>-<lang>/cognates.json) are known
//               from the start in every compared order, as the course-mode run counts them (base.mjs): a guide that
//               lists them is charged its reading time, and no order pays for teaching them.
//   Costs       the recipe time constants (content/<lang>/recipes/time.json) on a fixed grid of lesson sizes, never a
//               fit to written lessons: a lesson of w words and p patterns costs its first pass and reviews as the
//               time model counts a planned lesson; a reading, a practice set and an exam come every UNIT_EVERY
//               teaching lessons.
//   Controls    two negative controls must fail on every run: the book order fed in as the plan, and a seeded random
//               order, each written as an order file and scored by the same path as the plan. A control that passes
//               means the run cannot reject an order, and the unit fails.
//   S = 0       a unit where every order still has S = 0 over its hours (a script unit) is judged by its other checks:
//               J counts from the first unit where S is above zero.
// Before anything, pack-check must pass; a pack with a problem stops the run (exit 2).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadRecipes } from '../../content/prep/recipes.mjs';
import { fiveDayMinutes, moduleMinutes } from '../../content/prep/time.mjs';
import { loadGraph } from '../../graph/load.mjs';
import { LEVELS as GRAPH_LEVELS } from '../../graph/levels-data.mjs';
import { readRanks } from '../frequency.mjs';
import { firstPassOf } from '../limits.mjs';
import { readRoles } from '../method-score.mjs';
import { fitCost, randomOrder, textbookOrder, universe, valueAt, violations } from '../speed.mjs';
import { isGuide } from './guides.mjs';
import { checkPack } from './pack-check.mjs';
import { codeDir, packFiles } from './pack-contract.mjs';
import { checkFrequency, PackError, readPack } from './pack.mjs';
import { makeResolver, spellings } from './resolve.mjs';
import { baselineLessons, GUIDE_MINUTES, J, makeSentences, movesOf, placedOrder, timed, wordMovesOf } from './score.mjs';

// Method constants of this mode: teaching lessons between two unit overheads (a reading, a practice set and an exam),
// and the seed of the random control.
export const UNIT_EVERY = 10;
export const CONTROL_SEED = 1;
const GRID_WORDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const GRID_PATTERNS = [0, 1, 2];

/** Study minutes from the recipe time constants: a fit over the grid of planned lesson sizes, and the unit overhead. */
export function recipeCost(recipes) {
  const ids = (n, p) => Array.from({ length: n }, (_, i) => `${p}${i}`);
  const stub = (kind, words, patterns, opts = {}) => {
    const t = moduleMinutes({ module_key: `grid-${kind}`, kind, status: 'planned', plan: { words: ids(words, 'w'), constructions: ids(patterns, 'p') } }, recipes.time, { recipe: recipes.byKind.get(kind), ...opts });
    return t.first_pass + t.review;
  };
  const rows = GRID_WORDS.flatMap((w) => GRID_PATTERNS.map((p) => ({ words: w, patterns: p, minutes: stub('lesson', w, p) })));
  const fit = fitCost(rows);
  const reading = recipes.byKind.get('reading');
  const passageWords = (reading?.distinct_words?.per_unit ?? 0) * (reading?.distinct_words?.passage_words_per_distinct ?? 0);
  const parts = { reading: stub('reading', reading?.size?.new_words?.max ?? 0, 0, { passageWords }), practice: stub('practice', 0, 0), unit_exam: stub('unit_exam', 0, 0) };
  return { c0: Math.max(0, fit.c0), cw: Math.max(0, fit.cw), cp: Math.max(0, fit.cp), unit: parts.reading + parts.practice + parts.unit_exam, every: UNIT_EVERY, r2: fit.r2, rows, parts };
}

function packDigest(repoRoot, lang, native, code) {
  const h = createHash('sha256');
  for (const f of packFiles({ lang, native, code })) {
    const file = join(repoRoot, f.path);
    if (existsSync(file) && f.path.includes('.')) h.update(`${f.path}\t${createHash('sha256').update(readFileSync(file)).digest('hex')}\n`);
  }
  return h.digest('hex');
}

function commitOf(repoRoot) {
  try {
    const sha = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const dirty = execFileSync('git', ['-C', repoRoot, 'status', '--porcelain', '-uno', '--', '.'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return `${sha}${dirty ? ' (with uncommitted changes under this folder)' : ''}`;
  } catch { return 'not a git checkout'; }
}

/** Everything one language's no-course run reads, built once per order file. */
async function setup({ repoRoot, lang, order }) {
  const { problems } = await checkPack({ repoRoot, lang });
  if (problems.length) throw new PackError(`pack-check ${lang} finds ${problems.length} problem${problems.length === 1 ? '' : 's'} (first: ${problems[0].file}: ${problems[0].message}); run node scripts/plan/accept/pack-check.mjs ${lang} and fix the pack before an acceptance run`);
  const pack = readPack(repoRoot, lang);
  const frequency = checkFrequency(repoRoot, lang);
  const packJson = JSON.parse(readFileSync(join(pack.paths.graph, 'pack.json'), 'utf8'));
  const languageModule = join(repoRoot, codeDir(lang, packJson.code), 'language.mjs');
  const graph = loadGraph(join(repoRoot, 'curriculum-graph'), lang, { languageModule, native: packJson.native });
  const table = readRoles(repoRoot, lang);
  const recipes = loadRecipes(join(repoRoot, 'content', lang));
  const cost = recipeCost(recipes);
  const R = makeResolver({ graph, pack });
  const L = R.language;
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  const cxIds = new Set([...graph.paradigms, ...graph.constructions].map((c) => c.id));

  // A listed spelling's forms: "headword|spelling" keys, read whole and then with a row prefix taken off. A spelling
  // that names its headword (`suis [suivre]`) is read as that headword and keyed by its bare text.
  const formKeysOf = (s) => {
    for (const t of [R.norm(s), R.strip(s)]) {
      const r = t && R.word(t);
      const k = R.key(t);
      if (r?.isForm) return r.ids.filter((w) => hwById.has(w) && R.norm(hwById.get(w).lemma) !== k).map((w) => `${w}|${k}`);
    }
    return [];
  };
  const cellOf = (key) => {
    const [w, s] = key.split('|');
    const irregular = graph.forms.find((f) => f.of === w && R.norm(f.surface) === s);
    if (irregular) return irregular.cell;
    const toks = L.tokenize(s, { isWord: R.isWord });
    return toks.length ? L.lookupTokenStrict(R.index, toks[0]).find((x) => x.headwordId === w)?.cell ?? '' : '';
  };

  // The item set: core lists through the target level, every item the order lists, and what its patterns need.
  const targetLevel = order.targetLevel ?? 'A1';
  if (!GRAPH_LEVELS.includes(targetLevel)) throw new PackError(`targetLevel ${targetLevel} is not one of ${GRAPH_LEVELS.join(', ')}`);
  const items = new Set();
  const formCell = new Map();
  for (const l of order.lessons ?? []) {
    for (const s of spellings(l.spellings)) {
      for (const id of R.read(s)?.ids ?? []) items.add(id);
      for (const k of formKeysOf(s)) { items.add(k.split('|')[0]); formCell.set(k, cellOf(k)); }
    }
    for (const p of [...(l.patterns ?? []), ...(isGuide(l) ? l.gathers ?? [] : [])]) if (cxIds.has(p)) items.add(p);
  }
  let coreWords = 0; let corePatterns = 0;
  for (const lv of GRAPH_LEVELS.slice(0, GRAPH_LEVELS.indexOf(targetLevel) + 1)) {
    const f = join(repoRoot, 'curriculum-graph', 'core', 'levels', `${lang}-${lv}.json`);
    if (!existsSync(f)) continue;
    const d = JSON.parse(readFileSync(f, 'utf8'));
    for (const id of d.words ?? []) { items.add(id); coreWords += 1; }
    for (const id of d.constructions ?? []) { items.add(id); corePatterns += 1; }
  }
  const byId = new Map([...graph.paradigms, ...graph.constructions].map((c) => [c.id, c]));
  const need = [...items].filter((id) => byId.has(id));
  while (need.length) for (const n of byId.get(need.pop())?.needs ?? []) if (!items.has(n) && (byId.has(n) || hwById.has(n))) { items.add(n); if (byId.has(n)) need.push(n); }
  // Neutral positions, the same for every order: ids sorted, so no order's sequence leaks into the textbook order.
  const taughtAt = new Map([...items].sort().map((id, i) => [id, i + 1]));
  // The pair's cognates: known in every order from the start, never taught.
  const free = new Set((graph.pair?.words ?? []).map((w) => w.id).filter((id) => hwById.has(id)));
  const U = universe({ graph, table, taughtAt, free, ranks: readRanks(lang), core: {} });
  const formsOf = new Map(); // headword -> Map(spelling -> 0)
  for (const k of formCell.keys()) { const [w, s] = k.split('|'); if (!U.words.has(w)) continue; if (!formsOf.has(w)) formsOf.set(w, new Map()); formsOf.get(w).set(s, 0); }
  const formPattern = (cell) => { const p = String(cell).split('.')[0]; return Object.hasOwn(pack.formPatterns, p) ? pack.formPatterns[p] : undefined; };
  const sentences = makeSentences({ U, graph, table, pack, formCell });
  const warmIds = new Set();
  const warmFile = join(pack.paths.graph, 'warm-up.json');
  for (const w of JSON.parse(readFileSync(warmFile, 'utf8'))) for (const id of R.read(w.lemma)?.ids ?? []) warmIds.add(id);
  return {
    pack, frequency, packJson, graph, R, U, hwById, cxIds, formKeysOf, formCell, formsOf, formPattern, sentences, warmIds, cost,
    firstPass: firstPassOf(recipes), fiveDay: fiveDayMinutes(recipes.time), targetLevel, coreWords, corePatterns,
    digest: packDigest(repoRoot, lang, packJson.native, packJson.code), commit: commitOf(repoRoot),
  };
}

const unitNo = (u) => Number(String(u).replace(/\D/g, ''));
const L = (unit, key, words, patterns, extra, fk = []) => ({ unit, key, words, patterns, order: [...words, ...patterns], extra, fk, forms: fk.length });

/**
 * Lessons of an outside order written as an order file, so it can be scored as a plan. The lessons that end within
 * the plan's hours to the end of its Unit N (`hours`, at the run's costs) are spread over Units 1 to N, so the control
 * is judged over the same study time; the rest follow, UNIT_EVERY lessons to a unit.
 */
function asOrder(lessons, ctx, tag, { N = 1, hours = Infinity } = {}) {
  const ends = []; let t = 0;
  for (const l of timed(lessons, { ...ctx.cost, cf: ctx.cost.cw })) ends.push((t += l.minutes) / 60);
  const within = Math.max(1, ends.filter((h) => h <= hours + 1e-9).length);
  const per = Math.ceil(within / N);
  const out = [];
  lessons.forEach((l, i) => {
    const unit = i < within ? Math.floor(i / per) + 1 : N + 1 + Math.floor((i - within) / UNIT_EVERY);
    const lesson = i < within ? (i % per) + 1 : ((i - within) % UNIT_EVERY) + 1;
    out.push({ unit, lesson, kind: 'lesson', title: `${tag} ${unit}.${lesson}`, spellings: [...l.words.map((w) => ctx.hwById.get(w).lemma), ...l.fk.map((k) => k.split('|')[1])], patterns: [...l.patterns] });
  });
  return { schema: 'la-order@1', about: `negative control: ${tag}`, lessons: out };
}

function outsideOrders(ctx) {
  const { U, formsOf, formCell, formPattern, pack } = ctx;
  const pk = (seq) => baselineLessons(seq, { U, formsOf, formCell, formPattern });
  const placed = (b) => placedOrder(U, movesOf(b), wordMovesOf(b));
  return { book: pk(placed(pack.baselines.book)), app: pk(placed(pack.baselines.app)), level: pk(textbookOrder(U)) };
}

/**
 * The two negative controls of an order file, as order files: the book order, and a seeded random order. Each is cut
 * at the plan's hours to the end of Unit N, so Units 1 to N of a control cover the same study time.
 */
export async function controlOrders({ repoRoot, lang, order, N = 1, seed = CONTROL_SEED }) {
  const ctx = await setup({ repoRoot, lang, order });
  return controlsOf(ctx, N, scoreOrder(ctx, order, N).window, seed);
}
function controlsOf(ctx, N, hours, seed = CONTROL_SEED) {
  const { U, formsOf, formCell, formPattern } = ctx;
  return {
    book: asOrder(outsideOrders(ctx).book, ctx, 'book order as the plan', { N, hours }),
    random: asOrder(baselineLessons(randomOrder(U, seed), { U, formsOf, formCell, formPattern }), ctx, `random order, seed ${seed}`, { N, hours }),
    seed,
  };
}

/** Scores Units 1 to N of an order file against the book order. Returns { checks, ok, jOk, M, ... } for printing. */
function scoreOrder(ctx, order, N, args = []) {
  const { U, R, hwById, cxIds, formKeysOf, formsOf, formCell, formPattern, sentences, warmIds, cost: base, firstPass, fiveDay, pack } = ctx;
  const flag = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
  const cf = flag('--cf', null) === null ? base.cw : Number(flag('--cf'));
  const mine = (order.lessons ?? []).filter((l) => l.unit <= N);
  const placed = new Map(); const formAt = new Map(); const outOfGraph = [];
  const listed = []; const verbLesson = [];
  mine.forEach((l, i) => {
    const sp = spellings(l.spellings);
    listed[i] = sp.length; verbLesson[i] = false; const verbForms = new Map();
    for (const s of sp) {
      const r = R.read(s);
      if (!r) { outOfGraph.push(`${l.unit}.${l.lesson} ${s}`); continue; }
      if (r.unread.length) outOfGraph.push(`${l.unit}.${l.lesson} ${s} (${r.unread.join(', ')})`);
      for (const k of formKeysOf(s)) {
        if (!formAt.has(k)) formAt.set(k, i);
        const w = k.split('|')[0];
        if (hwById.get(w)?.pos === 'verb') { verbForms.set(w, (verbForms.get(w) ?? 0) + 1); if (verbForms.get(w) > 1) verbLesson[i] = true; }
      }
      for (const w of r.ids) if (U.words.has(w) && !placed.has(w)) placed.set(w, i);
    }
    for (const p of l.patterns ?? []) if (!cxIds.has(p)) outOfGraph.push(`${l.unit}.${l.lesson} pattern ${p}`);
  });
  const listedBefore = new Set();
  const head = mine.map((l, i) => {
    const words = [...placed].filter(([, j]) => j === i).map(([w]) => w);
    const fk = [...formAt].filter(([, j]) => j === i).map(([k]) => k);
    const own = (l.patterns ?? []).filter((p) => U.patterns.has(p));
    const gathered = isGuide(l) ? (l.gathers ?? []).filter((p) => U.patterns.has(p) && !listedBefore.has(p) && !own.includes(p)) : [];
    for (const p of [...own, ...gathered]) listedBefore.add(p);
    const key = `o-${l.unit}.${l.lesson}`;
    if (isGuide(l)) return { ...L(`unit${l.unit}`, key, words, [...own, ...gathered], true, fk), guide: true, minutes: GUIDE_MINUTES };
    return L(`unit${l.unit}`, key, words, own, !!l.extra || ['reading', 'practice', 'unit_exam'].includes(l.kind), fk);
  });
  // After Unit N: every item the plan has not taught, in the level-by-level order, its forms by the baselines' rule.
  const taught = new Set(head.flatMap((h) => h.order));
  const restForms = new Map();
  for (const [w, m] of formsOf) for (const [s] of m) if (!formAt.has(`${w}|${s}`)) { if (!restForms.has(w)) restForms.set(w, new Map()); restForms.get(w).set(s, 0); }
  const tail = baselineLessons(textbookOrder(U).filter((id) => !taught.has(id)), { U, formsOf: restForms, formCell, formPattern }).map((l) => ({ ...l, unit: 'after', key: 'after' }));
  const planned = [...head, ...tail];

  const firstPassAt = (h, i) => (h.guide ? h.minutes + base.cw * h.words.length + cf * h.forms : firstPass(listed[i], h.patterns.length, verbLesson[i]));
  const overTime = []; const overLocked = []; let longest = { at: 'none', minutes: 0 };
  head.forEach((h, i) => {
    const l = mine[i];
    if ((h.extra && !h.guide) || (l.unit === 1 && l.lesson === 1)) return;
    const m = firstPassAt(h, i);
    if (!h.guide && !pack.locked.includes(l.unit) && m > longest.minutes) longest = { at: `${l.unit}.${l.lesson}`, minutes: m };
    if (m > fiveDay) (pack.locked.includes(l.unit) ? overLocked : overTime).push(`${l.unit}.${l.lesson} ${h.guide ? 'guide ' : ''}${Math.round(m)} min`);
  });
  const first = mine.find((l) => l.unit === 1 && l.lesson === 1);
  const notWarm = first ? spellings(first.spellings).filter((s) => (R.read(s)?.ids ?? []).some((id) => !warmIds.has(id))) : [];

  const outside = outsideOrders(ctx);
  const measure = (c) => {
    const orders = { plan: planned, ...outside };
    const timedO = Object.fromEntries(Object.entries(orders).map(([k, l]) => [k, timed(l, c)]));
    const series = Object.fromEntries(Object.entries(timedO).map(([k, l]) => [k, sentences(l)]));
    return { orders, timedO, series };
  };
  const cost = { ...base, cf };
  const M = measure(cost);
  const zero = { minutes: 0, patterns: 0, reach: 0, words: 0, VP: 0, K: 0, F: 0 };
  const endOf = (m) => { const i = m.timedO.plan.findLastIndex((l) => unitNo(l.unit) === N); return i < 0 ? zero : m.series.plan[i]; };
  const pEnd = endOf(M);
  const window = pEnd.minutes / 60;
  const KEYS = ['plan', 'book', 'app', 'level'];
  const Jw = (k, h, m = M) => J(m.series[k], h);
  const silent = (h, m = M) => !(h > 0) || KEYS.every((k) => Jw(k, h, m) === 0);
  const thru = (() => { const r = base.rows; const a = r.reduce((s, x) => s + x.words * x.words, 0), b = r.reduce((s, x) => s + x.words * x.patterns, 0), c = r.reduce((s, x) => s + x.patterns * x.patterns, 0), d = r.reduce((s, x) => s + x.words * x.minutes, 0), e = r.reduce((s, x) => s + x.patterns * x.minutes, 0); const det = a * c - b * b; return { cw: (d * c - b * e) / det, cp: (a * e - b * d) / det }; })();
  const variants = [
    ['as fitted', cost],
    ['no fixed lesson cost', { ...cost, c0: 0, cw: Math.max(0, thru.cw), cf: Math.max(0, thru.cw), cp: Math.max(0, thru.cp) }],
    ['no reading, practice, exam time', { ...cost, unit: 0 }],
    ['forms free (cf = 0)', { ...cost, cf: 0 }],
  ];
  const sens = variants.map(([name, c]) => { const m = measure(c); const w = endOf(m).minutes / 60; return { name, silent: silent(w, m), faster: Jw('plan', w, m) > Jw('book', w, m) }; });
  const viol = { book: violations(M.orders.book, U).length, plan: violations(M.orders.plan.filter((l) => l.order), U).length };
  const jCheck = (h, name) => (silent(h)
    ? [`${name}: not judged, S is 0 in every order`, true, '']
    : [`${name} beats the book order`, Jw('plan', h) > Jw('book', h), `${Jw('plan', h).toFixed(0)} vs ${Jw('book', h).toFixed(0)}`]);
  const jChecks = [
    jCheck(window, `J over the first ${window.toFixed(1)} h (to the end of Unit ${N})`),
    ...[50, 100].map((h) => (window >= h ? jCheck(h, `J over the first ${h} h`) : [`J over the first ${h} h (judged once the plan reaches ${h} h)`, true, `not yet: plan ends at ${window.toFixed(1)} h`])),
    ['every sensitivity variant faster than the book order', sens.every((x) => x.silent || x.faster), sens.map((x) => `${x.name}: ${x.silent ? 'not judged' : x.faster ? 'faster' : 'SLOWER'}`).join('; ')],
  ];
  const checks = [
    ...jChecks,
    [`no lesson over ${fiveDay} first-pass minutes`, overTime.length === 0, `${overTime.join(', ') || (longest.minutes ? `none (longest ${longest.at}, ${longest.minutes} min)` : 'none')}${overLocked.length ? `; in locked units, reported only: ${overLocked.join(', ')}` : ''}`],
    ['order problems not above the book order', viol.plan <= viol.book, `${viol.plan} vs ${viol.book}`],
    ['every listed word in the graph', outOfGraph.length === 0, `${outOfGraph.length} not found`],
    ['the first lesson teaches only warm-up words', notWarm.length === 0, notWarm.length ? `${notWarm.join(', ')} ${notWarm.length > 1 ? 'are' : 'is'} not in warm-up.json` : (first ? 'yes' : 'no first lesson in Units 1 to N')],
  ];
  return { checks, jOk: jChecks.every((c) => c[1]), silentWindow: silent(window), M, pEnd, window, cf, cost, KEYS, Jw, head, mine, listed, verbLesson, firstPassAt, outOfGraph, held: 0 };
}

export async function runAcceptBook({ repoRoot, lang, order, orderFile, N, args = [] }) {
  const ctx = await setup({ repoRoot, lang, order });
  const S = scoreOrder(ctx, order, N, args);
  // The negative controls, scored by the same path: each must fail on J.
  const ctl = controlsOf(ctx, N, S.window);
  const ctlRows = [['book order as the plan', ctl.book], [`random order, seed ${ctl.seed}`, ctl.random]].map(([name, o]) => {
    const c = scoreOrder(ctx, o, N, args);
    return { name, fails: !c.jOk, detail: `J ${c.Jw('plan', c.window).toFixed(0)} vs ${c.Jw('book', c.window).toFixed(0)}`, window: c.window };
  });
  // Like J, the controls are judged from the first unit where S is above zero: over hours where every order has S = 0,
  // no order can beat another, so a control cannot fail either.
  const checks = [...S.checks, S.silentWindow
    ? ['negative controls fail: not judged, S is 0 in every order', true, '']
    : ['negative controls fail', ctlRows.every((x) => x.fails), ctlRows.map((x) => `${x.name} ${x.fails ? 'FAIL' : 'PASS, so the run cannot reject it'} (${x.detail})`).join('; ')]];
  const ok = checks.every((c) => c[1]);
  const { M, pEnd, window, cf, cost, KEYS, Jw } = S;
  const NAMES = { plan: 'plan', book: 'book', app: ctx.pack.baselines.app.label ?? 'app', level: 'level' };
  const out = [];
  out.push(`ACCEPTANCE Unit ${N}: ${ok ? 'PASS' : 'FAIL'}   (${orderFile}; reference: book order, no written course; cf = ${cf.toFixed(2)}; c0 ${cost.c0.toFixed(1)}, cw ${cost.cw.toFixed(2)}, cp ${cost.cp.toFixed(2)}, ${cost.unit.toFixed(1)} min every ${cost.every})`);
  for (const [name, pass, detail] of checks) out.push(`  ${pass ? 'pass' : 'FAIL'}  ${name}${detail ? `: ${detail}` : ''}`);
  const bookAt = (f) => valueAt(M.series.book, 'minutes', pEnd.minutes, f);
  out.push('', `end of Unit ${N}: plan ${window.toFixed(1)} h, ${pEnd.patterns} patterns, S ${pEnd.reach}, ${pEnd.words} words, VP ${pEnd.VP}, K ${pEnd.K}, F ${pEnd.F} | book at the same hours: ${bookAt('patterns')} patterns, S ${bookAt('reach')}, ${bookAt('words')} words, VP ${bookAt('VP')}, K ${bookAt('K')}, F ${bookAt('F')}`);
  const cmpH = [window, 50, 100];
  out.push(`J against outside orders (same items and costs), over ${cmpH.map((h) => `${h.toFixed(1)} h`).join(' / ')}:`);
  for (const k of KEYS) out.push(`  ${NAMES[k].padEnd(8)} ${cmpH.map((h) => Jw(k, h).toFixed(0)).join(' / ')}   plan ÷ this: ${cmpH.map((h) => (Jw(k, h) ? (Jw('plan', h) / Jw(k, h)).toFixed(2) : '-')).join(' / ')}`);
  out.push(`  words taught at ${cmpH.map((h) => `${h.toFixed(1)} h`).join(' / ')}: ${KEYS.map((k) => `${NAMES[k]} ${cmpH.map((h) => valueAt(M.series[k], 'minutes', h * 60, 'words')).join('/')}`).join('; ')}`);
  if (S.outOfGraph.length) out.push(`not in the graph: ${S.outOfGraph.join('; ')}`);
  out.push(`item set: core lists through ${ctx.targetLevel} (${ctx.coreWords} words, ${ctx.corePatterns} patterns) and every item the order lists, with what its patterns need: ${ctx.U.words.size} words, ${ctx.U.patterns.size} patterns, ${ctx.formCell.size} spelled forms; words known from the start: ${ctx.U.free.size || 'none'}`);
  out.push(`costs: recipe time constants on lessons of ${GRID_WORDS[0]} to ${GRID_WORDS.at(-1)} words and ${GRID_PATTERNS[0]} to ${GRID_PATTERNS.at(-1)} patterns (fit r2 ${cost.r2.toFixed(3)}); every ${cost.every} teaching lessons a reading ${cost.parts.reading} min, a practice set ${cost.parts.practice} min and an exam ${cost.parts.unit_exam} min`);
  out.push(`repo commit: ${ctx.commit}; pack sha256: ${ctx.digest}`);
  out.push(`frequency file: ${ctx.frequency.sha256 ? `sha256 ${ctx.frequency.sha256}${ctx.frequency.pinned ? ', as pinned' : ', no pin'}` : 'none'}`);
  if (args.includes('--why')) {
    const a = new Set(violations(M.orders.book, ctx.U));
    for (const v of violations(M.orders.plan.filter((l) => l.order), ctx.U)) if (!a.has(v)) out.push(`NEW ORDER PROBLEM ${v}`);
    for (const id of ctx.pack.whyPatterns ?? []) out.push(`${id} ${M.orders.plan.find((l) => l.order?.includes(id))?.key}`);
  }
  if (args.includes('--lessons')) {
    const charged = new Map(M.timedO.plan.map((l) => [l.key, l.minutes]));
    out.push('\nlessons of the order (unit.lesson, kind, words, forms and patterns charged, first-pass minutes, charged study minutes, spellings listed):');
    S.head.forEach((h, i) => {
      const l = S.mine[i]; const kind = h.guide ? 'guide' : h.extra ? 'extra' : 'lesson';
      const fp = kind === 'extra' ? '-' : Math.round(S.firstPassAt(h, i) * 10) / 10; const min = charged.get(h.key);
      out.push(`lesson\t${l.unit}.${l.lesson}\t${kind}\tW ${h.words.length}\tF ${h.forms}\tP ${h.patterns.length}\tfirst pass ${fp}\tcharged ${min === undefined ? '-' : min.toFixed(1)}\tlisted ${S.listed[i]}${S.verbLesson[i] ? ' verb' : ''}`);
    });
  }
  if (args.includes('--series')) {
    const to = Number(args[args.indexOf('--series') + 1]) || 40; const step = to > 40 ? 10 : 2.5; const hs = Array.from({ length: Math.round(to / step) }, (_, i) => step * (i + 1));
    out.push(`\nS by study hours: ${hs.join(' ')}`);
    for (const k of KEYS) out.push(`  ${NAMES[k].padEnd(8)} ${hs.map((h) => valueAt(M.series[k], 'minutes', h * 60, 'reach')).join(' ')}`);
  }
  return { lines: out, ok };
}
