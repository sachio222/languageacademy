// The "as planned" rows of the lesson contract (docs/contracts/lesson.md, section 3), checked on an order file: the
// list of every lesson of Units 1 to N with the spellings and patterns each teaches.
//
// makePlan({ ctx, order, sources }) -> plan
//   ctx       a language context (context.mjs)
//   order     { lessons: [{ unit, lesson, title, extra, kind?, spellings, patterns, gathers?, readingOf?, examples?,
//               note? }] }   (examples and note: a lesson's sentences and its note, when the order file holds them)
//   sources   what the order file does not hold, from the language's adapter (adapters/<lang>.mjs):
//               examples       { "unit.lesson": [text, ...] }  the lesson's recorded example sentences
//               notes          { "unit.lesson": text }         the write-up's note on its place and fillers
//               lockedLessons  ["unit.lesson", ...]            lessons locked outside the pack's locked units
//               names          [name, ...]                     names the graph's list does not hold yet
//               available      false, with `why`, when the language keeps these outside the repository and
//                              they are not on this machine: the rows that need them are then UNKNOWN
//               joint          { "unit.lesson": [key, ...] }   lessons whose examples are recorded together, in
//                                                              plan order; each of them gets all the sentences
//               stemRules      [{ tense, stemOf, less, endings: { person: ending }, pattern? }]  tenses built on
//                              the stem of another form of the same word: the form in cell `stemOf` less `less`,
//                              plus the person's ending. pattern: the rule's pattern (default: the pack's
//                              formPatterns for the tense)
// checkLesson(plan, lesson) -> { <row name>: result }   one result for each lesson-level row
// checkUnit(plan, unit, { comesBack }) -> { 'forms-in-a-row', 'comes-back' }
//
// Each check says what it found: { status, evidence, data?, value?, counted? }, with status PROVEN (the order file or
// the pack shows it), FAILED (they show it did not happen) or UNKNOWN (nothing here can settle it, and the evidence
// names who can). A row is never PROVEN because no problem was found by a check that did not run. The row's level
// (rows.mjs atLevel, from the `level` field of lesson.rows.json) turns that into the result:
// { status, level, evidence, value?, data?, met?, locked?, settledBy? }. Only a row at level blocks can be FAILED; a
// judged row is UNKNOWN and "needs a reviewer"; a reported row has status null and says in `met` whether the promise
// holds. locked: the lesson is locked and the failing row blocks, so it is reported and does not fail the run.
// makePlan takes `rows` (default: lesson.rows.json), so a row changes level by data.
//
// What counts as taught by a lesson (the page's Terms): a spelling this lesson or an earlier one lists, a headword
// such a spelling places, a word known from the start (Reference words and cognates), a name, a word of an earlier
// reading's table. The word check (leans-on) takes any form of a taught headword, as exwall.mjs does. The form check
// (forms) is strict: a form must be a listed spelling, or one a taught rule makes. A rule makes a form when the graph
// builds the form from a paradigm and
//   - the pack's regularForms cover its cell and ending (known from the headword alone), or
//   - a lesson so far lists that paradigm among its patterns, or
//   - a lesson so far lists the pattern the pack's formPatterns give for the form's cell;
// and when the form is an elision and a lesson so far lists the pack's elision pattern. A form the forms file spells
// out is made by a rule in three cases:
//   - its cell is one the pack's regularForms cover and it is the headword plus one of the regularForms endings;
//   - it is the very spelling a paradigm of the graph builds from the headword, whether or not the headword carries
//     that paradigm, and a lesson so far lists the paradigm or the tense's pattern;
//   - a stem rule of the language's adapter builds it (sources.stemRules: the stem of another form of the same word
//     plus the tense's ending), and lessons so far list both the rule's pattern and that other form.
//
// forms blocks only where a learner would meet the fault (ruling of 2026-12-03):
//   FAILED    a form the forms file spells out that no lesson so far lists, no reading table gives and nothing below
//             explains; or a form in a tense or person whose rule a later lesson lists (the rule is not taught yet)
//   reported  a form made by a rule taught in words, which no script can see:
//               - its rule is listed as a pattern by no lesson of the plan;
//               - an agreement (a form in one of the pack's regularForms cells) whose rule a later lesson lists;
//               - a spelling change inside a taught rule: the forms file respells a cell that one of the word's own
//                 paradigms builds (a regular verb whose stem changes its spelling), and that paradigm or its
//                 tense pattern is listed so far;
//               - a regular ending on a listed form of the same word (an agreement on a listed participle).
//             Each is named in the evidence and leaves the row UNKNOWN: never FAILED, and never PROVEN.
// leans-on fails only for a word the graph holds that is taught later or never. A word the graph cannot read, or a
// capital word inside a sentence that no name list holds, is UNKNOWN and named.
import { isGuide } from '../plan/accept/guides.mjs';
import { atLevel, readRows } from './rows.mjs';

const SHOW = 8; // how many words a line of evidence names before "and N more"

export const lessonName = (l) => `Unit ${l.unit}, Lesson ${l.lesson} (${l.title})`;
const keyOf = (unit, lesson) => `${unit}.${lesson}`;
const some = (xs, n = SHOW) => (xs.length > n ? `${xs.slice(0, n).join(', ')} and ${xs.length - n} more` : xs.join(', '));
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const pick = (src, key) => (src instanceof Map ? src.get(key) : src?.[key]);
const percent = (part, all) => (all ? Math.round((100 * part) / all) : 0);
const uniqueBy = (xs, key) => [...new Map(xs.map((x) => [key(x), x])).values()];

// A lesson's spellings cell as entries, each with the phrases listed beside it: `sûr (*bien sûr*)` is the entry sûr
// with the phrase bien sûr. The split is the acceptance run's (resolve.mjs spellings), which drops the brackets.
function rawEntries(cell) {
  if (Array.isArray(cell)) return cell.map((s) => ({ spelling: s, phrases: [] }));
  const parts = []; let depth = 0; let cur = '';
  for (const ch of cell ?? '') { if (ch === '(') depth += 1; if (ch === ')') depth -= 1; if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch; }
  parts.push(cur);
  return parts.map((raw) => ({
    spelling: raw.replace(/\(.*\)/g, '').replace(/[*]/g, '').trim(),
    phrases: [...raw.matchAll(/\(([^)]*)\)/g)].flatMap((m) => [...m[1].matchAll(/\*([^*]+)\*/g)].map((x) => x[1])),
  })).filter((e) => e.spelling);
}

export function makePlan({ ctx, order, sources = {}, rows = readRows() }) {
  const { R, L, graph, pack, hwById } = ctx;
  const rowByName = new Map(rows.map((r) => [r.name, r]));
  const tokenize = (text) => L.tokenize(text, { isWord: R.isWord });
  const lockedLessons = new Set(sources.lockedLessons ?? []);
  const moreNames = new Set((sources.names ?? []).map((n) => L.fold(n)));
  const RF = pack.regularForms ?? { cells: [], suffixes: [] };
  const stemRules = sources.stemRules ?? [];

  const lessons = (order.lessons ?? []).map((l, index) => {
    const guide = isGuide(l);
    const key = keyOf(l.unit, l.lesson);
    const entries = rawEntries(l.spellings).map((e) => {
      const text = R.bare(e.spelling);
      return { ...e, text, key: R.key(e.spelling), read: R.read(e.spelling), tokens: tokenize(text) };
    });
    return {
      index, key, unit: l.unit, lesson: l.lesson, title: l.title ?? '', guide, extra: !!l.extra,
      teaching: !l.extra && !guide && l.kind !== 'reading',
      locked: ctx.lockedUnits.includes(l.unit) || lockedLessons.has(key),
      entries, patterns: l.patterns ?? [], gathers: l.gathers ?? [], readingOf: l.readingOf ?? null,
      texts: [...(l.examples ?? []), ...(pick(sources.examples, key) ?? [])],
      note: pick(sources.notes, key) ?? l.note ?? null,
      sentences: [], firstByRule: [], jointWith: [], jointLast: null,
    };
  });
  const byKey = new Map(lessons.map((l) => [l.key, l]));

  // ---- what each lesson leaves known: the first lesson (by its place in the order) of each headword, spelling and pattern
  const placedAt = new Map(); const spelledAt = new Map(); const patternAt = new Map();
  const first = (map, k, i) => { if (!map.has(k)) map.set(k, i); };
  for (const l of lessons) {
    for (const e of l.entries) {
      for (const id of e.read?.ids ?? []) first(placedAt, id, l.index);
      first(spelledAt, e.key, l.index);
      for (const t of e.tokens) { first(spelledAt, t.norm, l.index); first(spelledAt, L.strictKey(t), l.index); }
    }
    for (const p of [...l.patterns, ...l.gathers]) first(patternAt, p, l.index);
    if (l.readingOf) {
      // a reading's word table teaches its words, in the spellings the table lists
      for (const id of ctx.readingWords(l.readingOf)) first(placedAt, id, l.index);
      for (const s of ctx.readingSpellings?.(l.readingOf) ?? []) for (const t of tokenize(s)) { first(spelledAt, t.norm, l.index); first(spelledAt, L.strictKey(t), l.index); }
    }
  }
  const at = (map, k) => (map.has(k) ? map.get(k) : Infinity);
  const known = (id, i) => ctx.free.has(id) || at(placedAt, id) <= i;

  // the cells each paradigm builds, read from the forms the graph generates
  const builds = new Map();
  for (const readings of R.index.values()) for (const r of readings) {
    if (r.via !== 'generated' || !r.paradigmId) continue;
    if (!builds.has(r.paradigmId)) builds.set(r.paradigmId, new Set());
    builds.get(r.paradigmId).add(r.cell);
  }

  // ---- the ways a form can be made, each with the first lesson from which it is: { at, rule, kind, surface? }
  //   regular    the pack's regularForms cover it (known from the headword alone)
  //   pattern    a paradigm or tense pattern builds it
  //   respelled  the forms file respells a cell one of the word's own paradigms builds (a spelling change in a rule)
  //   base       a regular ending on another form of the same word; at: where that form is listed
  //   stem       a stem rule builds it on another form of the same word; at: where both the rule's pattern and
  //              that form are listed (patternAt, listedAt: where each is)
  // -> { at, rule (the earliest way of any kind), sure (the earliest regular, pattern or stem way: the form is made
  //      by a listed rule), soft (the earliest respelled or base way: a rule taught in words), rules (the earliest
  //      pattern or respelled way), stem (the earliest stem way), wants (the paradigms and patterns that would make
  //      it, listed or not) }
  function ruleAt(reading, norm) {
    const ways = [];
    const hw = hwById.get(reading.headwordId);
    const lemma = R.norm(hw?.lemma ?? '');
    const tense = String(reading.cell ?? '').split('.')[0];
    const tensePattern = Object.hasOwn(pack.formPatterns ?? {}, tense) ? pack.formPatterns[tense] : null;
    const pattern = (id, kind) => ways.push({ at: at(patternAt, id), rule: id, kind });
    if (reading.via === 'generated') {
      const ending = norm.startsWith(lemma) ? norm.slice(lemma.length) : null;
      if (RF.cells.includes(reading.cell ?? '') && RF.suffixes.includes(ending)) ways.push({ at: -1, rule: `regular ${reading.cell}`, kind: 'regular' });
      if (reading.paradigmId) pattern(reading.paradigmId, 'pattern');
      if (tensePattern) pattern(tensePattern, 'pattern');
    } else if (reading.via !== 'lemma') {
      // the very spelling a paradigm of the graph builds from the headword: made by that rule, as a generated form is
      const stemOfLemma = L.lemmaBase?.(hw?.lemma ?? '') ?? hw?.lemma ?? '';
      const built = (graph.paradigms ?? []).filter((p) => (p.rules ?? []).some((rule) => rule.cell === reading.cell && stemOfLemma.endsWith(rule.strip) && R.norm(stemOfLemma.slice(0, stemOfLemma.length - rule.strip.length) + rule.add) === norm));
      for (const p of built) pattern(p.id, 'pattern');
      if (built.length && tensePattern) pattern(tensePattern, 'pattern');
      // a stem rule: the stem of another form of the same word, plus the tense's ending
      for (const sr of stemRules) {
        const ending = sr.tense === tense ? sr.endings?.[String(reading.cell).slice(tense.length + 1)] : undefined;
        const id = sr.pattern ?? tensePattern;
        if (ending === undefined || !id) continue;
        for (const other of ctx.formsOf(reading.headwordId)) {
          const base = R.norm(other.surface);
          if (other.cell !== sr.stemOf || !base.endsWith(sr.less) || base.slice(0, base.length - sr.less.length) + ending !== norm) continue;
          const listedAt = Math.min(at(spelledAt, base), at(spelledAt, other.surface));
          ways.push({ at: Math.max(at(patternAt, id), listedAt), rule: `${id} on the stem of ${other.surface}`, kind: 'stem', pattern: id, patternAt: at(patternAt, id), surface: other.surface, listedAt });
        }
      }
      const own = (hw?.paradigms ?? []).filter((p) => builds.get(p)?.has(reading.cell));
      for (const p of own) pattern(p, 'respelled');
      if (own.length && tensePattern) pattern(tensePattern, 'respelled');
      const part = String(reading.cell ?? '').split('.').at(-1);
      if (RF.cells.includes(part)) {
        if (lemma && RF.suffixes.some((s) => norm === lemma + s)) ways.push({ at: -1, rule: `regular ${part}`, kind: 'regular' });
        for (const other of ctx.formsOf(reading.headwordId)) {
          const base = R.norm(other.surface);
          if (base === norm || !RF.suffixes.some((s) => norm === base + s)) continue;
          ways.push({ at: Math.min(at(spelledAt, base), at(spelledAt, other.surface)), rule: `regular ${part} on ${other.surface}`, kind: 'base', surface: other.surface });
        }
      }
    }
    if (RF.elision && reading.cell === RF.elision.cell) pattern(RF.elision.pattern, 'pattern');
    const first = (kinds) => ways.filter((w) => kinds.includes(w.kind)).reduce((a, b) => (b.at < a.at ? b : a), { at: Infinity, rule: null });
    const any = first(['regular', 'pattern', 'stem', 'respelled', 'base']);
    return {
      at: any.at, rule: any.rule, sure: first(['regular', 'pattern', 'stem']), soft: first(['respelled', 'base']), rules: first(['pattern', 'respelled']),
      stem: ways.find((w) => w.kind === 'stem') ?? null,
      wants: [...new Set(ways.filter((w) => w.kind === 'pattern' || w.kind === 'respelled').map((w) => w.rule))],
    };
  }

  const isName = (t) => /^\p{Lu}/u.test(t.surface) && (graph.names.has(t.fold) || moreNames.has(t.fold));

  // ---- one word of an example, read against what lesson i leaves known
  //   name | listed | word (a taught headword's own spelling) | rule (a form a taught rule makes)
  //   form (a form of a taught headword that is not listed and that no listed rule makes). blocks: true when the
  //        forms file spells it out and nothing gives it, or when its tense is taught by a later lesson; false
  //        when a rule taught in words makes it (see the top of this file), with the reason in `why`
  //   untaught (the graph reads it, and no headword it reads as is taught: taught later or never)
  //   unread (not in the graph; maybeName when it has a capital and does not open its sentence)
  function classify(t, i, initial = false) {
    if (isName(t)) return { kind: 'name' };
    const norm = L.strictKey(t);
    if (at(spelledAt, t.norm) <= i || at(spelledAt, norm) <= i) return { kind: 'listed' };
    const readings = L.lookupTokenStrict(R.index, t);
    const whole = R.word(norm);
    if (readings.some((r) => r.via === 'lemma' && known(r.headwordId, i))) return { kind: 'word' };
    if (whole && !whole.isForm && whole.ids.some((id) => known(id, i))) return { kind: 'word' };
    const forms = readings.filter((r) => r.via !== 'lemma' && known(r.headwordId, i));
    if (forms.some((r) => r.cell === 'abbr')) return { kind: 'word' }; // a written short form is known with its headword (graph timeline)
    let soft = null; let later = null; let stem = null; const wants = [];
    for (const r of forms) {
      const made = ruleAt(r, norm);
      if (made.sure.at <= i) return { kind: 'rule', rule: made.sure.rule, head: r.headwordId, norm };
      stem ??= made.stem;
      if (made.soft.at <= i && (!soft || made.soft.at < soft.at)) soft = made.soft;
      if (made.rules.at !== Infinity && made.rules.at > i && (!later || made.rules.at < later.at)) later = made.rules;
      wants.push(...made.wants);
    }
    const lemmaOf = (id) => hwById.get(id)?.lemma ?? id;
    const formOf = forms[0]?.headwordId ?? (whole?.isForm ? whole.ids.find((id) => known(id, i)) : undefined);
    if (formOf !== undefined) {
      const of = `a form of ${lemmaOf(formOf)}`;
      const reported = (why) => ({ kind: 'form', blocks: false, norm, why });
      if (soft) return reported(soft.kind === 'respelled' ? `a spelling change inside the taught rule ${soft.rule}` : `the regular ending on ${soft.surface}, which is listed`);
      // an agreement (a cell the pack's regularForms name) stops no lesson, whenever its rule is listed
      const agreement = forms.some((r) => RF.cells.includes(String(r.cell ?? '').split('.').at(-1)));
      if (later && !agreement) return { kind: 'form', blocks: true, norm, why: `${of}; its rule ${later.rule} is taught later, in ${lessonName(lessons[later.at])}` };
      if (later) return reported(`an agreement; its rule ${later.rule} is listed later, in ${lessonName(lessons[later.at])}`);
      if (wants.length) return reported(`its rule ${wants[0]} is listed by no lesson`);
      const listed = Math.min(at(spelledAt, t.norm), at(spelledAt, norm));
      // a stem rule would build it: say which of its two pieces is missing
      const when = (n) => (n === Infinity ? null : lessonName(lessons[n]));
      const missing = !stem ? '' : stem.listedAt > i
        ? `; ${stem.pattern} builds it from ${stem.surface}, which ${stem.listedAt === Infinity ? 'no lesson lists' : `is listed later, in ${when(stem.listedAt)}`}`
        : `; ${stem.pattern}, ${stem.patternAt === Infinity ? 'listed by no lesson' : `listed later, in ${when(stem.patternAt)}`}, builds it from ${stem.surface}`;
      return { kind: 'form', blocks: true, norm, why: `${of} that the forms file spells out; no lesson so far lists it and no reading table gives it${listed === Infinity ? '' : ` (listed later, in ${lessonName(lessons[listed])})`}${missing}` };
    }
    if (readings.length || whole) {
      const ids = [...new Set([...readings.map((r) => r.headwordId), ...(whole?.ids ?? [])])];
      const when = Math.min(...ids.map((id) => at(placedAt, id)));
      return { kind: 'untaught', norm, why: `${ids.map(lemmaOf).join(' or ') || norm} is ${when === Infinity ? 'taught by no lesson of the plan' : `taught later, in ${lessonName(lessons[when])}`}` };
    }
    return { kind: 'unread', norm, why: 'not in the graph', maybeName: /^\p{Lu}/u.test(t.surface) && !initial };
  }

  // ---- each teaching lesson's examples, sentence by sentence, in the order of the plan, so a form made by rule is
  // counted as first in the first lesson whose examples use it
  const ruleSeen = new Set();
  for (const l of lessons) {
    if (!l.teaching) continue;
    for (const text of l.texts) {
      const bySentence = new Map();
      for (const t of tokenize(text)) { if (!bySentence.has(t.sentence)) bySentence.set(t.sentence, []); bySentence.get(t.sentence).push(t); }
      for (const tokens of bySentence.values()) l.sentences.push({ tokens, read: tokens.map((t, n) => classify(t, l.index, n === 0)) });
    }
    // examples the write-up records for several lessons together: which lesson a sentence belongs to is not
    // recorded, so each is also read against the last lesson of the group
    const group = (pick(sources.joint, l.key) ?? []).map((k) => byKey.get(k)).filter(Boolean);
    const last = group.at(-1);
    l.jointWith = group.filter((x) => x !== l);
    l.jointLast = last && last.index > l.index ? last : null;
    if (l.jointLast) for (const s of l.sentences) s.readLast = s.tokens.map((t, n) => classify(t, l.jointLast.index, n === 0));
    for (const s of l.sentences) for (const c of s.read) if (c.kind === 'rule' && !ruleSeen.has(`${c.head}|${c.norm}`)) { ruleSeen.add(`${c.head}|${c.norm}`); l.firstByRule.push(c.norm); }
  }

  return {
    ctx, lessons, placedAt, spelledAt, patternAt, at, known, ruleAt, classify, tokenize,
    row: (name) => { const r = rowByName.get(name); if (!r) throw new Error(`the row list has no row "${name}"`); return r; },
    unavailable: sources.available === false ? (sources.why ?? 'the sources of this language are not on this machine') : null,
    lesson: (unit, lesson) => byKey.get(keyOf(unit, lesson)),
    units: [...new Set(lessons.map((l) => l.unit))],
    teachingOf: (unit) => lessons.filter((l) => l.unit === unit && l.teaching),
  };
}

// ---- words-in-examples: is an entry in one of the sentences?
function covered(plan, entry, sentences, { phraseCovers }) {
  const { R, L, hwById } = plan.ctx;
  if (phraseCovers && entry.phrases.length) return true; // listed with its phrase: the phrase shows the word in use
  const runs = sentences.map((s) => s.map((t) => t.norm));
  const within = (want) => want.length > 0 && runs.some((run) => run.some((_, i) => want.every((w, j) => run[i + j] === w)));
  if (within(entry.tokens.map((t) => t.norm))) return true;
  if (entry.phrases.some((phrase) => within(plan.tokenize(phrase).map((t) => t.norm)))) return true;
  // a listed infinitive is covered by any of its own forms
  const verbs = !entry.read?.isForm && entry.tokens.length === 1 ? (entry.read?.ids ?? []).filter((id) => hwById.get(id)?.pos === 'verb') : [];
  if (!verbs.length) return false;
  return sentences.some((s) => s.some((t) => L.lookupTokenStrict(R.index, t).some((r) => verbs.includes(r.headwordId)) || (R.word(L.strictKey(t))?.ids ?? []).some((id) => verbs.includes(id))));
}

/**
 * The entries of a lesson's list that no sentence covers. sentences: [[token, ...], ...].
 * phraseCovers (the "as planned" row): an entry listed with a phrase is covered by that phrase. Without it (the "as
 * written" row) the entry or its phrase has to be in the sentences.
 */
export function uncovered(plan, lesson, sentences, { phraseCovers = true } = {}) {
  return lesson.entries.filter((e) => !covered(plan, e, sentences, { phraseCovers })).map((e) => e.text);
}

// ---- verbs: the verbs a lesson teaches, read from the entries that are one word (a fixed phrase teaches no verb)
export function verbsOf(plan, lesson) {
  const { R, hwById, pack } = plan.ctx;
  const out = new Map(); // verb id -> { infinitive: is its lemma listed, forms: [entry] }
  for (const e of lesson.entries) {
    const w = R.word(e.spelling) ?? R.word(R.strip(e.text));
    for (const id of (w?.ids ?? []).filter((x) => hwById.get(x)?.pos === 'verb')) {
      if (!out.has(id)) out.set(id, { infinitive: false, forms: [] });
      if (w.isForm) out.get(id).forms.push(e); else out.get(id).infinitive = true;
    }
  }
  const present = new Set(pack.sentenceForms?.paradigms ?? []);
  return [...out].map(([id, v]) => {
    const rule = (hwById.get(id).paradigms ?? []).find((p) => present.has(p)) ?? null;
    return { id, lemma: hwById.get(id).lemma, ...v, rule, regular: !!rule, ruleTaught: !!rule && plan.at(plan.patternAt, rule) <= lesson.index, isNew: plan.at(plan.placedAt, id) === lesson.index };
  });
}

// ---- whole-sets: the person sets of a verb (its present, and each tense), from the forms the graph holds or builds
function setsOf(plan, verbId) {
  const { ctx } = plan;
  const sets = new Map(); // tense -> Map(cell -> reading)
  for (const r of ctx.formsOf(verbId)) {
    const [tense, ...rest] = String(r.cell ?? '').split('.');
    const person = rest.join('.');
    if (person ? !ctx.personSuffixes.has(person) : ctx.personSuffixes.size > 0) continue;
    if (!sets.has(tense)) sets.set(tense, new Map());
    const cells = sets.get(tense);
    // the forms file's spelling of a cell wins over the paradigm's, as in the form index
    if (!cells.has(r.cell) || r.via === 'irregular') cells.set(r.cell, r);
  }
  return sets;
}

// the first lesson (by index) from which every form of the set is listed or made by a taught rule; Infinity if never
function setState(plan, cells, i) {
  let whole = -1; const missing = []; const never = [];
  for (const r of cells.values()) {
    const from = Math.min(plan.at(plan.spelledAt, r.surface), plan.ruleAt(r, r.surface).at);
    whole = Math.max(whole, from);
    if (from > i) missing.push(r.surface);
    if (from === Infinity) never.push(r.surface);
  }
  return { whole, missing: [...new Set(missing)], never: [...new Set(never)] };
}

function wholeSets(plan, lesson) {
  const { ctx } = plan;
  const { R, L } = ctx;
  const chunks = ctx.graph.settings?.formLevels?.chunks ?? [];
  const inPhrase = (verbId, cell) => chunks.some((c) => c.cells?.[verbId]?.includes(cell) && plan.at(plan.patternAt, c.construction) <= lesson.index);
  const opened = []; // { verb, tense, state }
  const seen = new Set();
  for (const v of verbsOf(plan, lesson)) {
    const sets = setsOf(plan, v.id);
    const candidates = [];
    if (v.infinitive) candidates.push(ctx.sentenceCells.filter((t) => sets.has(t)));
    for (const e of v.forms) {
      const cells = e.tokens.flatMap((t) => L.lookupTokenStrict(R.index, t)).filter((r) => r.headwordId === v.id && r.via !== 'lemma' && !inPhrase(v.id, r.cell));
      candidates.push([...new Set(cells.map((r) => String(r.cell).split('.')[0]))].filter((t) => sets.has(t) && cells.some((r) => sets.get(t).has(r.cell))));
    }
    for (const tenses of candidates.filter((c) => c.length)) {
      const states = tenses.map((tense) => ({ verb: v.lemma, tense, ...setState(plan, sets.get(tense), lesson.index) }));
      // a spelling that fits several tenses opens the one that is whole soonest
      const best = states.sort((a, b) => a.whole - b.whole || a.missing.length - b.missing.length)[0];
      if (!seen.has(`${v.id}|${best.tense}`)) { seen.add(`${v.id}|${best.tense}`); opened.push(best); }
    }
  }
  const failed = opened.filter((s) => s.whole === Infinity);
  const later = opened.filter((s) => s.whole > lesson.index && s.whole !== Infinity);
  const whole = opened.filter((s) => s.whole <= lesson.index);
  const name = (s) => `${s.verb} (${s.tense})`;
  const value = opened.length ? `${whole.length} of ${opened.length} whole` : 'no set';
  if (failed.length) return { status: 'FAILED', value, evidence: `no lesson of the plan finishes ${failed.map((s) => `${name(s)}: ${some(s.never)}`).join('; ')}${later.length ? `; finished later: ${later.map(name).join(', ')}` : ''}`, data: { opened } };
  // finished later: the script found the finishing lesson, so the number is counted; the plan does not name it
  if (later.length) return { status: 'UNKNOWN', counted: true, value, evidence: `${later.map((s) => `${name(s)} lacks ${some(s.missing)} here and is whole from ${lessonName(plan.lessons[s.whole])}`).join('; ')}. The plan has no field that names the finishing lesson; a planner records it`, data: { opened } };
  return { status: 'PROVEN', value, evidence: whole.length ? `whole: ${some(whole.map(name))} (verb sets only; adjective forms are not checked)` : 'the lesson opens no verb set (adjective forms are not checked)', data: { opened } };
}

export function checkLesson(plan, lesson) {
  const { ctx } = plan;
  const { hwById } = ctx;
  const out = {};
  // what a check found, as the row's result at the row's level
  const put = (row, status, evidence, data, more = {}) => { out[row] = atLevel(plan.row(row), { status, evidence, ...(data ? { data } : {}), ...more }, { locked: lesson.locked }); };

  // size: the acceptance run's number (accept.mjs firstPassOf): one row for each spelling listed, one card for each
  // pattern, and the Verb forms step when the lesson lists two or more forms of one verb
  const perVerb = new Map();
  for (const e of lesson.entries) if (e.read?.isForm) for (const id of e.read.ids) if (hwById.get(id)?.pos === 'verb') perVerb.set(id, (perVerb.get(id) ?? 0) + 1);
  const verbStep = [...perVerb.values()].some((n) => n > 1);
  const minutes = ctx.firstPass(lesson.entries.length, lesson.patterns.length, verbStep);
  const shown = Math.round(minutes * 10) / 10;
  put('size', minutes > ctx.fiveDay ? 'FAILED' : 'PROVEN', `${shown} first-pass minutes (limit ${ctx.fiveDay}): ${plural(lesson.entries.length, 'spelling')}, ${plural(lesson.patterns.length, 'pattern')}${verbStep ? ', Verb forms step' : ''}`, { minutes }, { value: `${shown} min` });

  // once: a spelling an earlier lesson lists as the same headword
  const again = [];
  for (const e of lesson.entries) {
    const ids = e.read?.ids ?? [];
    for (const earlier of plan.lessons.slice(0, lesson.index)) {
      const hit = earlier.entries.find((x) => x.key === e.key && ((x.read?.ids ?? []).some((id) => ids.includes(id)) || (!ids.length && !(x.read?.ids ?? []).length)));
      if (hit) { again.push(`${e.text} (${lessonName(earlier)})`); break; }
    }
  }
  put('once', again.length ? 'FAILED' : 'PROVEN', again.length ? `listed before: ${some(again)}` : `none of its ${plural(lesson.entries.length, 'spelling')} is listed by an earlier lesson`, { again });

  // examples, leans-on, forms, same-day
  const sentences = lesson.sentences;
  // A lesson whose examples are recorded together with a later lesson's: a word is a miss for certain when the last
  // lesson of the group does not teach it either; a word only that later lesson teaches leaves the row open.
  const pairs = sentences.flatMap((s) => s.tokens.map((t, i) => ({ t, own: s.read[i], last: s.readLast?.[i] ?? s.read[i] })));
  const misses = (is) => uniqueBy(pairs.filter((p) => is(p.last)), (p) => p.last.norm);
  const open = (is) => uniqueBy(pairs.filter((p) => is(p.own) && !is(p.last)), (p) => p.own.norm).map((p) => p.t.surface);
  const named = (ps) => ps.map((p) => `${p.t.surface} (${p.last.why})`);
  const together = lesson.jointWith.length ? `recorded together with ${lesson.jointWith.map((x) => `Lesson ${x.lesson} (${x.title})`).join(' and ')}` : '';
  const openLine = (xs, what) => `the examples are ${together}, and the write-up does not say which lesson a sentence belongs to. ${plural(xs.length, what)} taught by Lesson ${lesson.jointLast.lesson} (${lesson.jointLast.title}) and not by this lesson: ${some(xs)}. The planner records each lesson's own examples`;
  if (!sentences.length && plan.unavailable) {
    for (const row of ['examples', 'leans-on', 'forms']) put(row, 'UNKNOWN', `${plan.unavailable}, so the lesson's examples could not be read`);
  } else if (!sentences.length) {
    put('examples', 'FAILED', 'no example sentence is recorded for this lesson');
    put('leans-on', 'UNKNOWN', 'no example sentence is recorded, so there is no word to check');
    put('forms', 'UNKNOWN', 'no example sentence is recorded, so there is no form to check');
  } else {
    put('examples', 'PROVEN', `${plural(sentences.length, 'example sentence')} ${together || 'recorded'}, and each word read against the plan`, { sentences: sentences.length });

    // leans-on: FAILED only for a word the graph holds that is taught later or never
    const untaught = misses((c) => c.kind === 'untaught');
    const unread = misses((c) => c.kind === 'unread' && !c.maybeName).map((p) => p.t.surface);
    const maybeNames = misses((c) => c.kind === 'unread' && c.maybeName).map((p) => p.t.surface);
    const openWords = open((c) => c.kind === 'untaught');
    const cannot = [unread.length ? `graph cannot read: ${some(unread)}` : null, maybeNames.length ? `may be a name missing from the name lists: ${some(maybeNames)}` : null].filter(Boolean).join('; ');
    const leans = { misses: untaught.map((p) => ({ word: p.t.surface, why: p.last.why })), unread, maybeNames };
    if (untaught.length) put('leans-on', 'FAILED', `${plural(untaught.length, 'word')} of the graph not taught by this lesson: ${some(named(untaught))}${cannot ? `; ${cannot}` : ''}`, leans);
    else if (cannot || openWords.length) put('leans-on', 'UNKNOWN', [cannot ? `${cannot}. The word goes into the graph, or the name into a name list, before this row can be settled` : null, openWords.length ? openLine(openWords, 'word') : null].filter(Boolean).join('. '), { ...leans, open: openWords });
    else put('leans-on', 'PROVEN', `every word of ${plural(sentences.length, 'example sentence')} is taught by this lesson`, leans);

    // forms: FAILED only for a spelled-out form nothing gives, or a form whose rule comes later
    const blocking = misses((c) => c.kind === 'form' && c.blocks);
    const inWords = misses((c) => c.kind === 'form' && !c.blocks);
    const openForms = open((c) => c.kind === 'form' && c.blocks);
    const firstByRule = lesson.firstByRule.length;
    const counted = `${plural(firstByRule, 'form')} made by rule for the first time`;
    const reported = inWords.length ? `reported, since a script cannot see a rule taught in words: ${some(named(inWords))}` : '';
    const forms = { misses: blocking.map((p) => ({ form: p.t.surface, why: p.last.why })), reported: inWords.map((p) => ({ form: p.t.surface, why: p.last.why })), firstByRule, firstByRuleForms: lesson.firstByRule };
    const tail = [reported, counted].filter(Boolean).join('; ');
    if (blocking.length) put('forms', 'FAILED', `${plural(blocking.length, 'form')} that nothing so far gives the learner: ${some(named(blocking))}; ${tail}`, forms);
    else if (openForms.length) put('forms', 'UNKNOWN', `${openLine(openForms, 'form')}; ${tail}`, { ...forms, open: openForms });
    else if (inWords.length) put('forms', 'UNKNOWN', `no form fails; ${tail}`, forms);
    else put('forms', 'PROVEN', `every form in the examples is listed or made by a listed rule; ${counted}`, forms);
  }
  const passing = sentences.filter((s) => s.read.every((c) => c.kind !== 'untaught' && c.kind !== 'unread')).length;
  put('same-day', 'UNKNOWN', `${plural(passing, 'recorded example')} of ${sentences.length} use only words this lesson teaches${together ? ` (${together})` : ''}; the row asks for at least five natural things to say, or pieces the next lesson uses in full. A reviewer judges that, then a native-speaker reader confirms it`, { passing, sentences: sentences.length }, { value: `${passing} of ${sentences.length}` });

  // words-in-examples: the share of listed words in an example
  const lacking = uncovered(plan, lesson, sentences.map((s) => s.tokens));
  const listed = lesson.entries.length;
  const inExample = listed - lacking.length;
  if (!sentences.length && plan.unavailable) put('words-in-examples', 'UNKNOWN', `${plan.unavailable}, so the lesson's examples could not be read`, { uncovered: [], listed });
  else {
    const share = `${inExample} of ${plural(listed, 'listed word')} (${percent(inExample, listed)}%) ${listed === 1 ? 'is' : 'are'} in an example of the lesson or listed with ${listed === 1 ? 'its' : 'their'} phrase`;
    put('words-in-examples', lacking.length ? 'FAILED' : 'PROVEN', lacking.length ? `${share}${sentences.length ? '' : '; no example is recorded'}; not in one: ${some(lacking, 20)}` : share, { uncovered: lacking, listed, share: listed ? inExample / listed : null }, { value: `${inExample} of ${listed}` });
  }

  // verbs: the number of verbs, and whether the lesson keeps to one irregular verb or a set of regular verbs
  const verbs = verbsOf(plan, lesson);
  const say = (v) => `${v.lemma}${v.isNew ? '' : ' (met before)'}`;
  const irregular = verbs.filter((v) => !v.regular);
  const count = { count: verbs.length };
  if (verbs.length < 2) put('verbs', 'PROVEN', verbs.length ? `1 verb: ${say(verbs[0])}` : 'no verb', count, { value: `${verbs.length}` });
  else if (irregular.length) put('verbs', 'FAILED', `${verbs.length} verbs in one lesson: ${some(verbs.map(say))}; irregular: ${some(irregular.map((v) => v.lemma))}. A reviewer judges the reason for the exception`, count, { value: `${verbs.length}: exception` });
  else if (verbs.every((v) => v.ruleTaught)) put('verbs', 'PROVEN', `${verbs.length} regular verbs after their rule (${[...new Set(verbs.map((v) => v.rule))].join(', ')}): ${some(verbs.map(say))}`, count, { value: `${verbs.length}` });
  else put('verbs', 'FAILED', `${verbs.length} regular verbs, and no lesson so far lists the rule of ${some(verbs.filter((v) => !v.ruleTaught).map((v) => v.lemma))}. A reviewer judges the reason for the exception`, count, { value: `${verbs.length}: exception` });

  // whole-sets
  const sets = wholeSets(plan, lesson);
  put('whole-sets', sets.status, sets.evidence, sets.data, { value: sets.value, counted: sets.counted });

  // reason
  if (!lesson.note && plan.unavailable) put('reason', 'UNKNOWN', `${plan.unavailable}, so the lesson's note could not be read`);
  else put('reason', lesson.note ? 'PROVEN' : 'FAILED', lesson.note ? 'the write-up has a note for this lesson\'s place and fillers' : 'no note for this lesson\'s place and fillers is recorded', null, { value: lesson.note ? 'recorded' : 'not recorded' });

  // rows no field or script settles today
  put('purpose', 'UNKNOWN', 'The plan has no purpose field, so a script has nothing to read. A reviewer judges whether a learner could say what the lesson is for');
  put('everyday', 'UNKNOWN', 'No script reads how common the words are or whether the examples are positive. A reviewer judges it');
  put('place', 'UNKNOWN', 'The plan names no earlier lessons this one needs. A reviewer judges the cause of its place');
  return out;
}

export function checkUnit(plan, unit, { comesBack = null } = {}) {
  const teaching = plan.teachingOf(unit);
  const locked = teaching.length > 0 && teaching.every((l) => l.locked);
  const out = {};
  const put = (row, found) => { out[row] = atLevel(plan.row(row), found, { locked }); };

  // forms-in-a-row: a number
  const counts = teaching.map((l) => l.entries.filter((e) => e.read?.isForm).length);
  let most = 0; let from = 0;
  const span = Math.min(3, teaching.length);
  for (let i = 0; i + span <= teaching.length && span > 0; i += 1) {
    const n = counts.slice(i, i + span).reduce((a, b) => a + b, 0);
    if (n > most || i === 0) { most = n; from = i; }
  }
  const window = teaching.slice(from, from + span);
  put('forms-in-a-row', {
    status: null, value: `${most}`,
    evidence: teaching.length ? `${plural(most, 'new form')} in ${window.map((l) => `Lesson ${l.lesson} (${l.title})`).join(', ')}` : 'the unit has no teaching lesson',
    data: { most, lessons: window.map((l) => l.key), counts: Object.fromEntries(teaching.map((l, i) => [l.key, counts[i]])) },
  });

  // comes-back: the share of the unit's spellings back within three units, from the reuse count (comes-back.mjs),
  // when the language's adapter can give its texts
  const cb = comesBack?.get(unit);
  if (!cb) put('comes-back', { status: 'UNKNOWN', evidence: plan.unavailable ? `${plan.unavailable}, so where each word comes back could not be counted` : 'no reuse count was made for this unit. The planner counts where each word comes back' });
  else {
    const back = cb.taught - cb.notBack.length;
    const share = `${back} of ${cb.taught} (${percent(back, cb.taught)}%)`;
    const open = cb.cut && cb.notBack.length > 0; // the window is not closed, so the share can still rise
    put('comes-back', {
      status: !cb.notBack.length ? 'PROVEN' : open ? 'UNKNOWN' : 'FAILED', counted: true,
      value: open ? `${share} so far` : share,
      evidence: `${back} of ${plural(cb.taught, 'spelling')} (${percent(back, cb.taught)}%) are back in some form in ${cb.window}${cb.notBack.length ? `; not back: ${some(cb.notBack.map((w) => `${w.text} (Lesson ${w.lesson})`), 12)}` : ''}${open ? '. The plan stops before the three-unit window closes, so the share can still rise' : ''}`,
      data: { ...cb, share: cb.taught ? back / cb.taught : null },
    });
  }
  return out;
}
