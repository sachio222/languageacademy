// The "as written" rows of the lesson contract (docs/contracts/lesson.md, section 3), on one written lesson: a module
// in the format of scripts/content/schema/module.mjs. This version checks two of them by script:
//   words-in-cards         the share of the words and forms the lesson teaches that are in a card's example or an
//                          exercise's answer; one sentence can cover several
//   every-verb-conjugated  in a lesson of several regular verbs, each verb is conjugated at least once in the exercises
// and gives every other row as UNKNOWN: not built yet, or needing a reviewer and a native reader.
//
// moduleSentences(module) -> { cards: [text], answers: [text] }
// wordsInCards({ ctx, module, spellings, rows? }) -> result
// everyVerbConjugated({ ctx, module, spellings, rows? }) -> result
// checkWritten({ ctx, module, spellings, rows? }) -> { <row name>: result } for every "as written" row
//   spellings   what the plan lists for the lesson (a spellings cell of the order file, or an array). Left out, the
//               module's own vocabulary rows are read instead.
//   rows        the row list (default: lesson.rows.json). A row's level comes from it (rows.mjs atLevel): only a row
//               at level blocks can be FAILED, and words-in-cards, which is reported, is a share with no pass or fail.
//
// The module format names the taught-language slot `fr` in every language (the test language's modules use it too),
// and the item schema gives each field its role under the same name.
import { BLANK_MARKER, FIELD_ROLES } from '../content/schema/item.mjs';
import { makePlan, uncovered, verbsOf } from './planned.mjs';
import { atLevel, readRows } from './rows.mjs';

const TARGET = 'fr';
const isStr = (v) => typeof v === 'string' && v.trim() !== '';
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** The sentences a learner meets in the taught language: each card's examples, and each exercise's answer. */
export function moduleSentences(module) {
  const cards = (module.concepts ?? []).flatMap((c) => (c.examples ?? []).map((x) => x?.[TARGET])).filter(isStr);
  const answers = [];
  for (const item of module.items ?? []) {
    if (item.type === 'gapfill' && isStr(item.text) && Array.isArray(item.blanks)) {
      let i = 0;
      answers.push(item.text.replace(BLANK_MARKER, () => item.blanks[i++]?.answer ?? ''));
    } else if (FIELD_ROLES[item.type]?.answer?.[0] === TARGET && isStr(item.answer)) answers.push(item.answer);
  }
  return { cards, answers };
}

// the lesson as a one-lesson plan, so the planned rows' readers (entries, coverage, verbs) are the ones used here
function asLesson(ctx, module, spellings) {
  const listed = spellings ?? (module.vocabulary ?? []).map((v) => v?.[TARGET]).filter(isStr);
  const plan = makePlan({ ctx, order: { lessons: [{ unit: 1, lesson: 1, title: module.title ?? '', extra: false, spellings: listed, patterns: [] }] } });
  return { plan, lesson: plan.lessons[0] };
}

const rowOf = (rows, name) => rows.find((r) => r.name === name);
const percent = (part, all) => (all ? Math.round((100 * part) / all) : 0);

export function wordsInCards({ ctx, module, spellings, rows = readRows() }) {
  const { plan, lesson } = asLesson(ctx, module, spellings);
  const s = moduleSentences(module);
  const lacking = uncovered(plan, lesson, [...s.cards, ...s.answers].map((text) => plan.tokenize(text)), { phraseCovers: false });
  const where = `${plural(s.cards.length, 'card example')} and ${plural(s.answers.length, 'exercise answer')}`;
  const taught = lesson.entries.length;
  const inOne = taught - lacking.length;
  const share = `${inOne} of ${plural(taught, 'taught word')} (${percent(inOne, taught)}%) ${taught === 1 ? 'is' : 'are'} in one of ${where}`;
  return atLevel(rowOf(rows, 'words-in-cards'), {
    status: lacking.length ? 'FAILED' : 'PROVEN', value: `${inOne} of ${taught}`,
    evidence: lacking.length ? `${share}; in none: ${lacking.join(', ')}` : share,
    data: { uncovered: lacking, taught, share: taught ? inOne / taught : null },
  });
}

export function everyVerbConjugated({ ctx, module, spellings, rows = readRows() }) {
  const { plan, lesson } = asLesson(ctx, module, spellings);
  const row = rowOf(rows, 'every-verb-conjugated');
  const verbs = verbsOf(plan, lesson).filter((v) => v.regular);
  if (verbs.length < 2) return atLevel(row, { status: 'PROVEN', evidence: `the lesson teaches fewer than two regular verbs (${verbs.length}), so the row asks nothing of it`, data: { conjugated: [], notConjugated: [] } });
  // a conjugated form: a form of the verb, not its infinitive, in a cell with a person where the language has persons
  const finite = (r) => r.via !== 'lemma' && (ctx.personSuffixes.size === 0 || ctx.personSuffixes.has(String(r.cell ?? '').split('.').slice(1).join('.')));
  const said = new Set(moduleSentences(module).answers.flatMap((text) => plan.tokenize(text)).flatMap((t) => ctx.L.lookupTokenStrict(ctx.R.index, t)).filter(finite).map((r) => r.headwordId));
  const conjugated = verbs.filter((v) => said.has(v.id)).map((v) => v.lemma);
  const missing = verbs.filter((v) => !said.has(v.id)).map((v) => v.lemma);
  return atLevel(row, {
    status: missing.length ? 'FAILED' : 'PROVEN',
    evidence: missing.length ? `${missing.length} of ${verbs.length} regular verbs are conjugated in no exercise answer: ${missing.join(', ')}` : `each of ${verbs.length} regular verbs is conjugated in an exercise answer`,
    data: { conjugated, notConjugated: missing },
  });
}

export function checkWritten({ ctx, module, spellings, rows = readRows() }) {
  const out = {};
  for (const row of rows.filter((r) => r.stage === 'written')) {
    if (row.name === 'words-in-cards') out[row.name] = wordsInCards({ ctx, module, spellings, rows });
    else if (row.name === 'every-verb-conjugated') out[row.name] = everyVerbConjugated({ ctx, module, spellings, rows });
    else out[row.name] = atLevel(row, { status: 'UNKNOWN', evidence: row.check === 'not built' ? 'the check for this row is not built yet' : `no script settles this row; ${row.settledBy ?? 'a native-speaker reader'} settles it` });
  }
  return out;
}
