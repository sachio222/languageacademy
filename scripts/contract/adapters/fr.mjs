// The French adapter of the contract checker: where the French plan keeps what an order file does not hold. This is
// the only file of scripts/contract that knows about the French planning notes; the checks read its result as data.
//
// The planning notes are the vault (sachio222/languageacademy-vault), found as the acceptance tests find it: LA_VAULT,
// else the team's layout, <parent>/agent_workspaces/language_academy beside <parent>/woodshed/<this repository>.
//   unit-plans/units-1-12.md, units-13-on.md, units-16-on.md   the write-ups: one note for each lesson of a planned
//                                                              unit under "Each lesson's place and fillers", with
//                                                              the example sentences of Units 3 to 15 in italics
//   unit-plans/records/examples/unitN.txt                      the example sentences of Units 16 on, `lesson|text`
//   unit-plans/readings-16-on/reading-N.fr.md                  the drafted readings of Units 16 on
//   unit-plans/accept/unitN.json                               the order files of Units 16 on (Units 3 to 15 are in
//                                                              content/fr/orders/ of this repository)
//
// sources({ repoRoot }) -> { available, why, plannedThrough, orderFile(), examples, notes, lockedLessons, names,
//                            reuseTexts, gaps }
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const vaultDir = (repoRoot) => process.env.LA_VAULT ?? resolve(repoRoot, '..', '..', 'agent_workspaces', 'language_academy');
const unitPlans = (repoRoot) => join(vaultDir(repoRoot), 'projects', 'product', 'curriculum', 'research', 'course-plan', 'unit-plans');
const WRITEUPS = ['units-1-12.md', 'units-13-on.md', 'units-16-on.md'];

// Unit 3, Lessons 6 and 7 (the two partir lessons) are locked by Jake's ruling of 2026-11-28 (units-1-12.md, "Locked
// by Jake: 1, 2, and Unit 3's partir lessons"). content/fr/orders/plan-state.json holds locked units only.
const LOCKED_LESSONS = ['3.6', '3.7'];
// Cast and place names the examples use that curriculum-graph/languages/fr/names.json does not hold yet: the list of
// the vault's exwall.mjs, with their capitals. sources() adds the "Cast names:" line of each drafted reading.
const NAMES = ['Proust', 'Swann', 'Notre-Dame', 'Notre', 'Dame', 'Picasso', 'Neuf', 'Orsay', 'Grasse', 'Québec', 'Croix', 'Rousse', 'Angoulême', 'Saint', 'Malo', 'Roche', 'Martin', 'Inès', 'Lukas', 'Giulia', 'Berlin'];

const italics = (s) => [...String(s).replace(/\*\*/g, '').matchAll(/\*([^*]+)\*/g)].map((m) => ({ text: m[1].trim(), at: m.index }));
const isSentence = (s) => /[.!?…]["»”]?$/.test(s);
const push = (map, key, value) => { (map[key] ??= []).push(value); };

/**
 * One write-up: the note of each lesson of each planned unit, the example sentences in it, and every italic run the
 * reuse report counts (scripts/plan/accept/reuse.mjs reads the same list the same way).
 *   notes     { "unit.lesson": text }   a note for several lessons ("6 and 7", "8 to 10") is the note of each
 *   examples  { "unit.lesson": [run] }  italic runs that end as a sentence. In a note for several lessons, a number and
 *                                       a colon ("10: ") or a sentence that starts "Lesson 7 ..." moves to that
 *                                       lesson, and sentences before the first such mark belong to the first lesson.
 *                                       A note for several lessons with no mark gives every sentence to each of them
 *   joint     { "unit.lesson": [keys] } the lessons of such a note with no mark: their examples are recorded together
 *   mentions  [{ unit, lesson, text }]  italic runs with a space or a sentence mark; a note with no mark is read at
 *                                       its last lesson, as the reuse report reads it
 */
export function parseWriteup(markdown) {
  const notes = {}; const examples = {}; const mentions = []; const joint = {};
  let unit = null; let inList = false;
  for (const line of String(markdown).split('\n')) {
    const h = /^## Unit (\d+) \(planned/.exec(line);
    if (h) { unit = Number(h[1]); inList = false; continue; }
    if (/^## /.test(line)) { unit = null; continue; }
    if (!unit) continue;
    if (/^Each lesson's place and fillers/.test(line)) { inList = true; continue; }
    if (/^(Every example word above|Reading \d+ uses|Why it is faster|\*\*)/.test(line)) { inList = false; continue; }
    const m = inList && /^- (\d+)(?: (and|to) (\d+))?: (.*)$/.exec(line);
    if (!m) continue;
    const a = Number(m[1]); const b = m[3] ? Number(m[3]) : a;
    const lessons = m[2] === 'to' ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [...new Set([a, b])];
    for (const n of lessons) notes[`${unit}.${n}`] = [notes[`${unit}.${n}`], m[4]].filter(Boolean).join(' ');
    // the marks that move to another lesson of the note, by their place in the text: "10: " after a sentence, and
    // "Lesson 7 closes on ..." at the start of one (a lesson named in passing is no mark)
    const marks = [];
    if (lessons.length > 1) {
      for (const x of m[4].matchAll(/(?<=[.!?)»*]) (\d+): /g)) if (lessons.includes(Number(x[1]))) marks.push({ at: x.index, lesson: Number(x[1]) });
      for (const x of m[4].matchAll(/(?<=[.!?*] )Lesson (\d+) (?=[a-z])/g)) if (lessons.includes(Number(x[1]))) marks.push({ at: x.index, lesson: Number(x[1]) });
      marks.sort((p, q) => p.at - q.at);
    }
    const together = lessons.length > 1 && !marks.length;
    if (together) for (const n of lessons) joint[`${unit}.${n}`] = lessons.map((x) => `${unit}.${x}`);
    for (const run of italics(m[4])) {
      const lesson = marks.filter((k) => k.at < run.at).at(-1)?.lesson ?? (together ? lessons.at(-1) : lessons[0]);
      if (/\s|[.!?…]/.test(run.text)) mentions.push({ unit, lesson, text: run.text });
      if (isSentence(run.text)) for (const n of together ? lessons : [lesson]) push(examples, `${unit}.${n}`, run.text);
    }
  }
  return { notes, examples, mentions, joint };
}

/** The last unit a write-up heads "## Unit N (planned". A draft or a withdrawn proposal is not planned. */
export const plannedThrough = (markdowns) => Math.max(0, ...markdowns.flatMap((md) => [...String(md).matchAll(/^## Unit (\d+) \(planned/gm)].map((m) => Number(m[1]))));

/** An examples file of one unit, `lesson|text` a line. */
export function parseExamplesFile(text, unit) {
  const out = {};
  for (const line of String(text).split('\n')) {
    const i = line.indexOf('|');
    if (i > 0 && /^\d+$/.test(line.slice(0, i).trim()) && line.slice(i + 1).trim()) push(out, `${unit}.${Number(line.slice(0, i))}`, line.slice(i + 1).trim());
  }
  return out;
}

/**
 * Tenses whose forms are built on the stem of another form, for the `forms` row: the imperfect is the nous present
 * form less -ons, plus the imperfect ending (nous disons, il disait). The checker counts such a form as made by rule
 * once a lesson so far lists the tense's pattern (the pack's formPatterns) and the verb's own stem form.
 * { tense, stemOf: the cell of the stem form, less: what that form drops, endings: { person: ending }, pattern? }
 */
export const STEM_RULES = [{ tense: 'impf', stemOf: 'prs.1pl', less: 'ons', endings: { '1sg': 'ais', '2sg': 'ais', '3sg': 'ait', '1pl': 'ions', '2pl': 'iez', '3pl': 'aient' } }];

/** The names a drafted reading lists under "Cast names:" (people and places of its unit), capitalised ones only. */
export function castNames(markdown) {
  const line = /^Cast names:(.*)$/m.exec(String(markdown));
  return line ? line[1].split(',').map((s) => s.trim()).filter((s) => /^\p{Lu}/u.test(s)) : [];
}

/** The French lines of a drafted reading: its "## Text" section without the English lines, which start with ">". */
export function readingText(markdown) {
  const out = []; let inText = false;
  for (const line of String(markdown).split('\n')) {
    if (/^## /.test(line)) { inText = /^## Text\b/.test(line); continue; }
    if (inText && line.trim() && !line.startsWith('>')) out.push(line.trim());
  }
  return out;
}

export function sources({ repoRoot }) {
  const U = unitPlans(repoRoot);
  const missing = WRITEUPS.map((f) => join(U, f)).filter((f) => !existsSync(f));
  if (missing.length) return { available: false, why: `the French planning notes are not on this machine (expected ${missing[0]}); set LA_VAULT to your checkout of the vault`, examples: {}, notes: {}, joint: {}, lockedLessons: LOCKED_LESSONS, names: NAMES, stemRules: STEM_RULES, reuseTexts: [], gaps: [], orderFile: () => null, plannedThrough: 0 };
  const markdowns = WRITEUPS.map((f) => readFileSync(join(U, f), 'utf8'));
  const last = plannedThrough(markdowns);
  const examples = {}; const notes = {}; const reuseTexts = []; const joint = {}; const names = new Set(NAMES);
  for (const md of markdowns) {
    const w = parseWriteup(md);
    Object.assign(notes, w.notes);
    Object.assign(joint, w.joint);
    for (const [k, v] of Object.entries(w.examples)) examples[k] = [...(examples[k] ?? []), ...v];
    reuseTexts.push(...w.mentions);
  }
  // Units 16 on record their examples in a file; the write-up's notes repeat them, so the file alone is read.
  const exDir = join(U, 'records', 'examples');
  for (const f of existsSync(exDir) ? readdirSync(exDir) : []) {
    const n = Number(/^unit(\d+)\.txt$/.exec(f)?.[1]);
    if (!n || n > last) continue;
    for (const k of Object.keys(examples)) if (k.startsWith(`${n}.`)) { delete examples[k]; delete joint[k]; }
    for (const [k, v] of Object.entries(parseExamplesFile(readFileSync(join(exDir, f), 'utf8'), n))) { examples[k] = v; for (const text of v) reuseTexts.push({ unit: n, lesson: Number(k.split('.')[1]), text }); }
  }
  const readDir = join(U, 'readings-16-on');
  const draftedReadings = [];
  for (const f of existsSync(readDir) ? readdirSync(readDir) : []) {
    const n = Number(/^reading-(\d+)\.fr\.md$/.exec(f)?.[1]);
    if (!n || n > last) continue;
    draftedReadings.push(n);
    const md = readFileSync(join(readDir, f), 'utf8');
    for (const name of castNames(md)) names.add(name);
    for (const text of readingText(md)) reuseTexts.push({ unit: n, lesson: 99, text });
  }
  const orderFile = () => [join(repoRoot, 'content', 'fr', 'orders', `unit${last}.json`), join(U, 'accept', `unit${last}.json`)].find((f) => existsSync(f)) ?? null;
  return {
    available: true, why: null, plannedThrough: last, orderFile, examples, notes, joint, lockedLessons: LOCKED_LESSONS, names: [...names], stemRules: STEM_RULES, reuseTexts, draftedReadings: draftedReadings.sort((a, b) => a - b),
    gaps: [
      'content/fr/orders/plan-state.json lists Units 1 and 2 as locked. Unit 3, Lessons 6 and 7 (the two partir lessons) are locked by Jake\'s ruling of 2026-11-28, and only this adapter says so.',
      `The order file of Units 1 to ${last} is ${orderFile() ?? 'not found'}; content/fr/orders/ in this repository holds the order files of Units 3 to 15 only.`,
    ],
  };
}
