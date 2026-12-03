// The "as planned" rows, on small plans. Rows that need only a pack run on the made-up test language zz
// (scripts/graph/test/fixtures/lang-zz), so nothing here depends on one language's words; the cases Jake ruled on in
// French (Je veux un chien, J'aime danser, bien sûr) run on the French pack as it is in the repository.
import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { lightContext } from '../context.mjs';
import { checkLesson, checkUnit, makePlan } from '../planned.mjs';
import { STEM_RULES } from '../adapters/fr.mjs';
import { REPO_ROOT, readRows } from '../rows.mjs';

const ZZ_ROOT = join(REPO_ROOT, 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
const zz = await lightContext({ repoRoot: ZZ_ROOT, lang: 'zz' });
const fr = await lightContext({ repoRoot: REPO_ROOT, lang: 'fr' });

const L = (unit, lesson, title, spellings, patterns = [], more = {}) => ({ unit, lesson, title, extra: false, spellings, patterns, ...more });
const rowsOf = (ctx, lessons, sources = {}, at = lessons.at(-1), rows = undefined) => {
  const plan = makePlan({ ctx, order: { lessons }, sources, rows });
  return checkLesson(plan, plan.lesson(at.unit, at.lesson));
};
// the row list with some rows moved to another level, as an edit of lesson.rows.json would move them
const withLevels = (levels) => readRows().map((r) => (levels[r.name] ? { ...r, level: levels[r.name] } : r));

// ---- words-in-examples: coverage, not one sentence a word (Jake's ruling). A share, which never fails.

test('Je veux un chien covers veux and chien', () => {
  const r = rowsOf(fr, [L(1, 1, 'vouloir', 'veux, chien')], { examples: { '1.1': ['Je veux un chien.'] } });
  assert.equal(r['words-in-examples'].status, null, 'a share, with no pass or fail');
  assert.equal(r['words-in-examples'].met, true);
  assert.equal(r['words-in-examples'].value, '2 of 2');
  assert.deepEqual(r['words-in-examples'].data.uncovered, []);
});

test('a lesson whose every word is in one of two sentences has every word in an example', () => {
  const r = rowsOf(fr, [L(1, 1, 'vouloir', 'veux, chien, veut, chat')], { examples: { '1.1': ['Je veux un chien.', 'Elle veut un chat.'] } });
  assert.equal(r['words-in-examples'].met, true);
});

test('a listed word in no sentence is reported as a share, never failed, and the word is named', () => {
  const r = rowsOf(fr, [L(1, 1, 'vouloir', 'veux, chien, maison')], { examples: { '1.1': ['Je veux un chien.'] } });
  assert.equal(r['words-in-examples'].status, null);
  assert.equal(r['words-in-examples'].level, 'reported');
  assert.equal(r['words-in-examples'].met, false);
  assert.equal(r['words-in-examples'].value, '2 of 3');
  assert.match(r['words-in-examples'].evidence, /2 of 3 listed words \(67%\)/);
  assert.deepEqual(r['words-in-examples'].data.uncovered, ['maison']);
  assert.match(r['words-in-examples'].evidence, /maison/);
});

// ---- a row's level is data

test('a row changes level by the row list, not by code: reason blocks when the list says so', () => {
  const lessons = [L(1, 1, 'Bread', ['pano'])];
  assert.equal(rowsOf(zz, lessons).reason.status, null, 'reported in lesson.rows.json');
  const blocking = rowsOf(zz, lessons, {}, lessons[0], withLevels({ reason: 'blocks' })).reason;
  assert.equal(blocking.status, 'FAILED');
  assert.equal(blocking.level, 'blocks');
  const judged = rowsOf(zz, lessons, {}, lessons[0], withLevels({ reason: 'judged' })).reason;
  assert.equal(judged.status, 'UNKNOWN');
  assert.match(judged.evidence, /^needs a reviewer\./);
});

test('a row that blocks stops failing when the row list says it is reported', () => {
  const lessons = [L(1, 1, 'Bread', ['pano'])];
  assert.equal(rowsOf(zz, lessons).examples.status, 'FAILED');
  const reported = rowsOf(zz, lessons, {}, lessons[0], withLevels({ examples: 'reported' })).examples;
  assert.equal(reported.status, null);
  assert.equal(reported.met, false);
});

test("J'aime danser covers aimer and danser: an infinitive is covered by any of its own forms", () => {
  const r = rowsOf(fr, [L(1, 1, 'aimer', 'aimer, danser, chanter')], { examples: { '1.1': ["J'aime danser."] } });
  assert.deepEqual(r['words-in-examples'].data.uncovered, ['chanter']);
});

test('a noun is not covered by another form of itself', () => {
  const r = rowsOf(fr, [L(1, 1, 'chien', 'chien')], { examples: { '1.1': ["J'ai deux chiens."] } });
  assert.deepEqual(r['words-in-examples'].data.uncovered, ['chien']);
});

test('an entry listed with a phrase is covered by the phrase', () => {
  const r = rowsOf(fr, [L(1, 1, 'pouvoir', 'peux, sûr (*bien sûr*), accord (*d\'accord*)')], { examples: { '1.1': ['Je peux.'] } });
  assert.deepEqual(r['words-in-examples'].data.uncovered, []);
});

test('an entry of several words is covered only by the words together', () => {
  const lessons = [L(1, 1, 'soir', "ce soir, j'ai, l'")];
  assert.deepEqual(rowsOf(fr, lessons, { examples: { '1.1': ["J'ai l'ami ce soir."] } })['words-in-examples'].data.uncovered, []);
  assert.deepEqual(rowsOf(fr, lessons, { examples: { '1.1': ["J'ai l'ami. Ce chat, le soir."] } })['words-in-examples'].data.uncovered, ['ce soir']);
});

test('with no example recorded, examples fails, leans-on and forms are unknown, and every listed word is uncovered', () => {
  const r = rowsOf(zz, [L(1, 1, 'Eat', ['mi', 'mangi'], ['zz:cx:verb.present'])]);
  assert.equal(r.examples.status, 'FAILED');
  assert.equal(r['leans-on'].status, 'UNKNOWN');
  assert.equal(r.forms.status, 'UNKNOWN');
  assert.equal(r['words-in-examples'].status, null);
  assert.equal(r['words-in-examples'].met, false);
  assert.deepEqual(r['words-in-examples'].data.uncovered, ['mi', 'mangi']);
});

// ---- leans-on and forms

const ZZ_BASE = [
  L(1, 1, 'I eat', ['mi', 'vi', 'mangi', 'drinki'], ['zz:cx:verb.present']),
  L(1, 2, 'Bread', ['la', 'pano', 'kota']),
];

test('an example whose every word is taught passes leans-on and forms; a present form after the present rule is made by rule', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Mi mangas la pano.', 'Vi drinkas.'] } });
  assert.equal(r.examples.status, 'PROVEN');
  assert.equal(r['leans-on'].status, 'PROVEN');
  assert.equal(r.forms.status, 'PROVEN');
  assert.equal(r.forms.data.firstByRule, 2, 'mangas and drinkas are made by rule for the first time');
});

test('a form made by rule counts as first only once across the plan', () => {
  const lessons = [...ZZ_BASE, L(1, 3, 'More', ['akva'])];
  const r = rowsOf(zz, lessons, { examples: { '1.2': ['Mi mangas la pano.'], '1.3': ['Vi mangas. Vi drinkas la akva.'] } });
  assert.equal(r.forms.data.firstByRule, 1, 'drinkas is new here; mangas was made in the lesson before');
});

// forms blocks only where a learner would meet the fault: a form the forms file spells out that nothing gives, or a
// form in a tense a later lesson teaches. A form made by a rule taught in words (a rule no lesson lists as a
// pattern, an agreement, a spelling change inside a taught rule) is reported, and the row is UNKNOWN, since the
// checker cannot see a rule taught in words. The row is PROVEN only when every form is listed or made by a listed rule.

test('an example using a tense a later lesson teaches fails forms, names that lesson, and passes the word check', () => {
  const lessons = [...ZZ_BASE, L(2, 1, 'I ate', ['estis'], ['zz:cx:verb.past'])];
  const r = rowsOf(zz, lessons, { examples: { '1.2': ['Mi mangis la pano.'] } }, lessons[1]);
  assert.equal(r['leans-on'].status, 'PROVEN', 'mangi is taught, so the word check accepts any form of it');
  assert.equal(r.forms.status, 'FAILED');
  assert.match(r.forms.evidence, /mangis/);
  assert.match(r.forms.evidence, /taught later, in Unit 2, Lesson 1 \(I ate\)/);
  assert.deepEqual(r.forms.data.misses.map((m) => m.form), ['mangis']);
});

test('a form whose rule no lesson lists as a pattern is reported, not failed, and the row is unknown', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Mi mangis la pano.'] } });
  assert.equal(r.forms.status, 'UNKNOWN');
  assert.deepEqual(r.forms.data.misses, []);
  assert.deepEqual(r.forms.data.reported, [{ form: 'mangis', why: 'its rule zz:cx:verb.past is listed by no lesson' }]);
  assert.match(r.forms.evidence, /reported/);
  assert.match(r.forms.evidence, /mangis \(its rule zz:cx:verb\.past is listed by no lesson\)/);
  assert.equal(r.forms.data.firstByRule, 0, 'a reported form is not counted as made by rule');
  assert.match(r.forms.evidence, /mangis/);
  assert.match(r.forms.evidence, /zz:cx:verb\.past/);
});

test('the same example passes forms once a lesson has listed the tense rule', () => {
  const lessons = [...ZZ_BASE, L(2, 1, 'I ate', ['estis'], ['zz:cx:verb.past'])];
  const r = rowsOf(zz, lessons, { examples: { '2.1': ['Mi mangis la pano.'] } });
  assert.equal(r.forms.status, 'PROVEN');
});

test("a form's tense pattern from the pack's formPatterns counts as its rule", () => {
  const lessons = [...ZZ_BASE, L(2, 1, 'I ate', ['estis'], ['zz:cx:past'])];
  assert.equal(rowsOf(zz, lessons, { examples: { '2.1': ['Mi mangis.'] } }).forms.status, 'PROVEN');
});

test('Je danserai fails forms in French when the future is taught by a later lesson', () => {
  const lessons = [L(1, 1, 'pronouns', 'je'), L(1, 2, '-er verbs', 'danser, parle', ['fr:cx:verb.er.present']), L(2, 1, 'Tomorrow', 'demain', ['fr:cx:verb.future'])];
  const r = rowsOf(fr, lessons, { examples: { '1.2': ['Je danse.', 'Je danserai.'] } }, lessons[1]);
  assert.equal(r['leans-on'].status, 'PROVEN');
  assert.equal(r.forms.status, 'FAILED');
  assert.match(r.forms.evidence, /danserai/);
  assert.match(r.forms.evidence, /Unit 2, Lesson 1 \(Tomorrow\)/);
  assert.doesNotMatch(r.forms.evidence, /danse \(/, 'danse is made by the -er present rule');
});

test('Je danserai is reported, not failed, when no lesson of the plan lists the future as a pattern', () => {
  const lessons = [L(1, 1, 'pronouns', 'je'), L(1, 2, '-er verbs', 'danser, parle', ['fr:cx:verb.er.present'])];
  const r = rowsOf(fr, lessons, { examples: { '1.2': ['Je danse.', 'Je danserai.'] } });
  assert.equal(r.forms.status, 'UNKNOWN');
  assert.deepEqual(r.forms.data.reported.map((m) => m.form), ['danserai']);
});

test('an agreement whose rule a later lesson lists is reported, not failed: délicieuse before the -eux rule', () => {
  // the pack's regularForms name the agreement cells (feminine, plural); a form in one of them stops no lesson
  const lessons = [L(1, 1, 'Food', 'elle, est [être], délicieux'), L(2, 1, 'Endings', 'heureux', ['fr:cx:adj.eux'])];
  const r = rowsOf(fr, lessons, { examples: { '1.1': ['Elle est délicieuse.'] } }, lessons[0]);
  assert.equal(r.forms.status, 'UNKNOWN');
  assert.deepEqual(r.forms.data.misses, []);
  assert.deepEqual(r.forms.data.reported, [{ form: 'délicieuse', why: 'an agreement; its rule fr:cx:adj.eux is listed later, in Unit 2, Lesson 1 (Endings)' }]);
  assert.match(r.forms.evidence, /délicieuse \(an agreement; its rule fr:cx:adj\.eux is listed later, in Unit 2, Lesson 1 \(Endings\)\)/);
  const after = rowsOf(fr, [...lessons, L(2, 2, 'More', 'très')], { examples: { '2.2': ['Elle est délicieuse.'] } });
  assert.equal(after.forms.status, 'PROVEN', 'once the rule is listed, the form is made by it');
});

test('a form the forms file spells out must be listed: no rule makes it', () => {
  const lessons = [L(1, 1, 'pronouns', 'je, ils'), L(1, 2, 'aller', 'aller, vais')];
  const r = rowsOf(fr, lessons, { examples: { '1.2': ['Je vais.', 'Ils vont.'] } });
  assert.equal(r.forms.status, 'FAILED');
  assert.match(r.forms.evidence, /vont/);
  assert.match(r.forms.evidence, /forms file spells/);
  assert.doesNotMatch(r.forms.evidence, /vais/);
  assert.deepEqual(r.forms.data.misses.map((m) => m.form), ['vont']);
});

test('nous allons is the spelling the -er present builds from aller, so it is no spelled-out fault', () => {
  const lessons = [L(1, 1, 'pronouns', 'nous'), L(1, 2, 'aller', 'aller, vais', ['fr:cx:verb.er.present'])];
  assert.equal(rowsOf(fr, lessons, { examples: { '1.2': ['Nous allons.'] } }).forms.status, 'PROVEN');
});

// a form the forms file spells out is still made by rule when a listed rule builds that very spelling

test('a spelled-out form that equals what a listed rule builds from the headword is made by that rule: réagi', () => {
  // the forms file spells réagi, and réagir does not carry the -ir participle paradigm; the paradigm builds réagi all the same
  const taught = [L(1, 1, 'React', 'il, a, réagir', ['fr:cx:ptcp.ir'])];
  const r = rowsOf(fr, taught, { examples: { '1.1': ['Il a réagi.'] } });
  assert.equal(r.forms.status, 'PROVEN');
  assert.deepEqual(r.forms.data.firstByRuleForms, ['réagi']);
  const never = rowsOf(fr, [L(1, 1, 'React', 'il, a, réagir')], { examples: { '1.1': ['Il a réagi.'] } });
  assert.equal(never.forms.status, 'UNKNOWN', 'no lesson lists a rule that builds it: reported');
  assert.match(never.forms.data.reported[0].why, /listed by no lesson/);
  const later = [L(1, 1, 'React', 'il, a, réagir'), L(1, 2, 'Done', 'fini', ['fr:cx:ptcp.ir'])];
  assert.equal(rowsOf(fr, later, { examples: { '1.1': ['Il a réagi.'] } }, later[0]).forms.status, 'FAILED', 'the rule comes in a later lesson');
});

test('a spelled-out form that no rule builds from the headword is not made by a rule that builds another spelling', () => {
  // the -ir participle rule builds "senti" from sentir, never the present form "sent"
  const r = rowsOf(fr, [L(1, 1, 'Smell', 'il, sentir', ['fr:cx:ptcp.ir', 'fr:cx:verb.ir.present'])], { examples: { '1.1': ['Il sent.'] } });
  assert.equal(r.forms.status, 'FAILED');
});

// a tense built on the stem of another form (data from the language's adapter): in French the imperfect is the nous
// present form less -ons, plus the imperfect ending

const STEMS = { stemRules: STEM_RULES };

test('an imperfect on the stem of the listed nous form is made by rule once the imperfect pattern is listed', () => {
  const lessons = [L(1, 1, 'dire', 'il, dire, disons'), L(1, 2, 'Before', 'avant', ['fr:cx:imparfait'])];
  const r = rowsOf(fr, lessons, { ...STEMS, examples: { '1.2': ['Il disait.'] } });
  assert.equal(r.forms.status, 'PROVEN');
  assert.deepEqual(r.forms.data.firstByRuleForms, ['disait']);
});

test('the same imperfect fails while the nous form is listed by no lesson, and the evidence names that form', () => {
  const lessons = [L(1, 1, 'dire', 'il, dire'), L(1, 2, 'Before', 'avant', ['fr:cx:imparfait'])];
  const r = rowsOf(fr, lessons, { ...STEMS, examples: { '1.2': ['Il disait.'] } });
  assert.equal(r.forms.status, 'FAILED');
  assert.match(r.forms.evidence, /fr:cx:imparfait builds it from disons, which no lesson lists/);
});

test('the same imperfect fails while the nous form or the imperfect pattern is listed only by a later lesson', () => {
  const nousLater = [L(1, 1, 'dire', 'il, dire', ['fr:cx:imparfait']), L(1, 2, 'We say', 'disons')];
  const a = rowsOf(fr, nousLater, { ...STEMS, examples: { '1.1': ['Il disait.'] } }, nousLater[0]);
  assert.equal(a.forms.status, 'FAILED');
  assert.match(a.forms.evidence, /builds it from disons, which is listed later, in Unit 1, Lesson 2 \(We say\)/);
  const ruleLater = [L(1, 1, 'dire', 'il, dire, disons'), L(1, 2, 'Before', 'avant', ['fr:cx:imparfait'])];
  const b = rowsOf(fr, ruleLater, { ...STEMS, examples: { '1.1': ['Il disait.'] } }, ruleLater[0]);
  assert.equal(b.forms.status, 'FAILED');
  assert.match(b.forms.evidence, /fr:cx:imparfait, listed later, in Unit 1, Lesson 2 \(Before\), builds it from disons/);
});

test('the stem rule is data: without it the imperfect of dire is a spelled-out form that nothing gives', () => {
  const lessons = [L(1, 1, 'dire', 'il, dire, disons'), L(1, 2, 'Before', 'avant', ['fr:cx:imparfait'])];
  assert.equal(rowsOf(fr, lessons, { examples: { '1.2': ['Il disait.'] } }).forms.status, 'FAILED');
  const other = { stemRules: [{ tense: 'impf', stemOf: 'prs.2pl', less: 'ez', endings: { '3sg': 'ait' } }] };
  assert.equal(rowsOf(fr, lessons, { ...other, examples: { '1.2': ['Il disait.'] } }).forms.status, 'FAILED', 'dites less -ez does not give disait');
});

test('a form that is not the stem plus the tense ending is not made by the stem rule: était is not on the stem of sommes', () => {
  const lessons = [L(1, 1, 'être', 'il, être, sommes'), L(1, 2, 'Before', 'avant', ['fr:cx:imparfait'])];
  assert.equal(rowsOf(fr, lessons, { ...STEMS, examples: { '1.2': ['Il était.'] } }).forms.status, 'FAILED');
});

test('a spelled-out form that a later lesson lists fails, and the evidence names that lesson', () => {
  const lessons = [L(1, 1, 'pronouns', 'je, ils'), L(1, 2, 'aller', 'aller, vais'), L(1, 3, 'They go', 'vont')];
  const r = rowsOf(fr, lessons, { examples: { '1.2': ['Ils vont.'] } }, lessons[1]);
  assert.equal(r.forms.status, 'FAILED');
  assert.match(r.forms.evidence, /listed later, in Unit 1, Lesson 3 \(They go\)/);
});

test('an agreement the forms file spells out is reported when it is the regular ending on a listed form of the same word', () => {
  // faite is fait + e: the pack names -e as a regular feminine ending, and fait is listed
  const listed = [L(1, 1, 'faire', 'elle, est [être], faire, fait')];
  const r = rowsOf(fr, listed, { examples: { '1.1': ['Elle est faite.'] } });
  assert.equal(r.forms.status, 'UNKNOWN', 'reported, not failed, and not proven: the agreement rule is taught in words');
  assert.deepEqual(r.forms.data.misses, []);
  assert.deepEqual(r.forms.data.reported, [{ form: 'faite', why: 'the regular ending on fait, which is listed' }]);
  const bare = [L(1, 1, 'faire', 'elle, est [être], faire')];
  const miss = rowsOf(fr, bare, { examples: { '1.1': ['Elle est faite.'] } });
  assert.equal(miss.forms.status, 'FAILED', 'fait is not listed, so nothing gives the learner faite');
  assert.match(miss.forms.evidence, /faite/);
});

test('a spelling change inside a taught rule is reported, not failed: nous mangeons after the -er present', () => {
  const lessons = [L(1, 1, 'pronouns', 'nous'), L(1, 2, 'manger', 'manger', ['fr:cx:verb.er.present'])];
  const r = rowsOf(fr, lessons, { examples: { '1.2': ['Nous mangeons.'] } });
  assert.equal(r.forms.status, 'UNKNOWN');
  assert.deepEqual(r.forms.data.misses, []);
  assert.deepEqual(r.forms.data.reported, [{ form: 'mangeons', why: 'a spelling change inside the taught rule fr:cx:verb.er.present' }]);
});

test('a regular ending on the headword itself is made by rule, as the pack\'s regular forms say, even when the forms file spells it', () => {
  // sympas is sympa + s; the forms file spells it out, and the pack counts a plural -s as known from the headword
  const r = rowsOf(fr, [L(1, 1, 'Nice', 'ils, sont, sympa')], { examples: { '1.1': ['Ils sont sympas.'] } });
  assert.equal(r.forms.status, 'PROVEN');
});

test('the same spelling change is reported when no lesson lists its rule, and fails when a later lesson does', () => {
  const none = [L(1, 1, 'pronouns', 'nous'), L(1, 2, 'manger', 'manger')];
  const inWords = rowsOf(fr, none, { examples: { '1.2': ['Nous mangeons.'] } });
  assert.equal(inWords.forms.status, 'UNKNOWN');
  assert.deepEqual(inWords.forms.data.reported, [{ form: 'mangeons', why: 'its rule fr:cx:verb.er.present is listed by no lesson' }]);
  const later = [...none, L(1, 3, '-er verbs', 'parle', ['fr:cx:verb.er.present'])];
  assert.equal(rowsOf(fr, later, { examples: { '1.2': ['Nous mangeons.'] } }, later[1]).forms.status, 'FAILED');
});

test('a form an earlier reading lists in its word table is listed', () => {
  const reading = { unit: 1, lesson: 3, title: 'Reading: bread', extra: true, spellings: '', patterns: [], readingOf: 'zz-reading-1' };
  const after = L(1, 4, 'More', ['akva']);
  const past = L(2, 1, 'I ate', ['estis'], ['zz:cx:verb.past']);
  const sources = { examples: { '1.4': ['Mi mangis la pano.'] } };
  const ctx = { ...zz, readingSpellings: (key) => (key === 'zz-reading-1' ? ['mangis'] : []) };
  assert.equal(rowsOf(ctx, [...ZZ_BASE, reading, after, past], sources, after).forms.status, 'PROVEN');
  assert.equal(rowsOf(ctx, [...ZZ_BASE, after, past], sources, after).forms.status, 'FAILED', 'without the reading, no lesson so far lists the form or its rule');
});

// leans-on fails only for a word the graph holds that is taught later or never. A word the graph cannot read, or a
// name missing from the name lists, is UNKNOWN and named: the fault may be the graph's, not the lesson's.

test('a word the graph holds that no lesson teaches fails leans-on, and a name does not', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Ana mangas la pomo.'] } });
  assert.equal(r['leans-on'].status, 'FAILED');
  assert.match(r['leans-on'].evidence, /pomo/);
  assert.match(r['leans-on'].evidence, /taught by no lesson of the plan/);
  assert.doesNotMatch(r['leans-on'].evidence, /Ana/i);
  assert.deepEqual(r['leans-on'].data.misses.map((m) => m.word), ['pomo']);
});

test('a word of a later lesson fails leans-on in the earlier one, and the later lesson is named', () => {
  const plan = makePlan({ ctx: zz, order: { lessons: ZZ_BASE }, sources: { examples: { '1.1': ['Mi mangas la pano.'] } } });
  const r = checkLesson(plan, plan.lesson(1, 1));
  assert.equal(r['leans-on'].status, 'FAILED');
  assert.match(r['leans-on'].evidence, /pano/);
  assert.match(r['leans-on'].evidence, /taught later, in Unit 1, Lesson 2 \(Bread\)/);
});

test('a word the graph cannot read is unknown, never failed, and the word is named', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Mi mangas la xyzzy.'] } });
  assert.equal(r['leans-on'].status, 'UNKNOWN');
  assert.match(r['leans-on'].evidence, /graph cannot read: xyzzy/);
  assert.deepEqual(r['leans-on'].data.unread, ['xyzzy']);
  assert.deepEqual(r['leans-on'].data.misses, []);
});

test('a capital word inside a sentence that no name list holds is unknown, as a name that may be missing', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Mi mangas la pano. Vi mangas Zorba.'] } });
  assert.equal(r['leans-on'].status, 'UNKNOWN');
  assert.match(r['leans-on'].evidence, /may be a name missing from the name lists: Zorba/);
  assert.deepEqual(r['leans-on'].data.maybeNames, ['Zorba']);
});

test('a lesson with a word taught by no lesson and a word the graph cannot read fails, and names both', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Mi mangas la pomo.', 'Vi drinkas la xyzzy.'] } });
  assert.equal(r['leans-on'].status, 'FAILED');
  assert.match(r['leans-on'].evidence, /pomo/);
  assert.match(r['leans-on'].evidence, /graph cannot read: xyzzy/);
});

test('a name the adapter supplies is known', () => {
  const r = rowsOf(zz, ZZ_BASE, { examples: { '1.2': ['Zorba mangas.'] }, names: ['Zorba'] });
  assert.equal(r['leans-on'].status, 'PROVEN');
});

// ---- examples a write-up records for several lessons together

const JOINT = { '1.2': ['1.2', '1.3'], '1.3': ['1.2', '1.3'] };
const jointPlan = (both) => makePlan({ ctx: zz, order: { lessons: [...ZZ_BASE, L(1, 3, 'Water', ['akva'])] }, sources: { examples: { '1.2': both, '1.3': both }, joint: JOINT } });

test('examples recorded for two lessons together: a word of the later lesson leaves the earlier one unknown, never failed or proven', () => {
  const plan = jointPlan(['Mi mangas la pano.', 'Vi drinkas la akva.']);
  const earlier = checkLesson(plan, plan.lesson(1, 2));
  assert.equal(earlier['leans-on'].status, 'UNKNOWN');
  assert.match(earlier['leans-on'].evidence, /akva/);
  assert.match(earlier['leans-on'].evidence, /Lesson 3 \(Water\)/);
  assert.equal(checkLesson(plan, plan.lesson(1, 3))['leans-on'].status, 'PROVEN');
});

test('examples recorded for two lessons together: a word neither lesson teaches fails both', () => {
  const plan = jointPlan(['Mi mangas la pomo.']);
  assert.equal(checkLesson(plan, plan.lesson(1, 2))['leans-on'].status, 'FAILED');
  assert.equal(checkLesson(plan, plan.lesson(1, 3))['leans-on'].status, 'FAILED');
});

test('examples recorded for two lessons together: a listed word in the shared sentences is covered in each lesson', () => {
  const plan = jointPlan(['Mi mangas la pano kota.', 'Vi drinkas la akva.']);
  assert.deepEqual(checkLesson(plan, plan.lesson(1, 2))['words-in-examples'].data.uncovered, []);
  assert.deepEqual(checkLesson(plan, plan.lesson(1, 3))['words-in-examples'].data.uncovered, []);
});

test('examples recorded for two lessons together are not counted as the earlier lesson\'s own for same-day', () => {
  const plan = jointPlan(['Mi mangas la pano.', 'Vi drinkas la akva.']);
  assert.match(checkLesson(plan, plan.lesson(1, 2))['same-day'].evidence, /recorded together with Lesson 3 \(Water\)/);
});

// ---- once

test('a spelling listed in two lessons fails once in the second, which names the first', () => {
  const lessons = [L(1, 1, 'Bread', ['pano', 'kota']), L(1, 2, 'More bread', ['pano', 'domo'])];
  const plan = makePlan({ ctx: zz, order: { lessons } });
  assert.equal(checkLesson(plan, plan.lesson(1, 1)).once.status, 'PROVEN');
  const second = checkLesson(plan, plan.lesson(1, 2)).once;
  assert.equal(second.status, 'FAILED');
  assert.match(second.evidence, /pano/);
  assert.match(second.evidence, /Unit 1, Lesson 1 \(Bread\)/);
});

test('a spelling listed again as another headword is not listed twice', () => {
  const lessons = [L(1, 1, 'être', 'être, suis, est [être]'), L(1, 2, 'directions', 'est, ouest, suis [suivre]')];
  assert.equal(rowsOf(fr, lessons).once.status, 'PROVEN');
});

// ---- size, and locked lessons

const BIG = ['akva', 'amiko', 'arbo', 'auto', 'domo', 'filmo', 'hundo', 'kota', 'lakto', 'libro', 'pano', 'parko', 'pomo', 'skolo', 'tablo', 'urbo', 'bela', 'eta', 'granda', 'nova'];
const BIG_PATTERNS = ['zz:cx:verb.object', 'zz:cx:article.definite', 'zz:cx:adj.after-noun', 'zz:cx:copula.esti'];

test('a lesson over the first-pass limit fails size, and one inside it passes', () => {
  const big = rowsOf(zz, [L(1, 1, 'Everything', BIG, BIG_PATTERNS)]).size;
  assert.equal(big.status, 'FAILED');
  assert.equal(big.level, 'blocks');
  assert.ok(big.data.minutes > zz.fiveDay, `${big.data.minutes} minutes`);
  assert.ok(!big.locked);
  const small = rowsOf(zz, [L(1, 1, 'Bread', ['pano', 'kota'])]).size;
  assert.equal(small.status, 'PROVEN');
  assert.match(small.evidence, /first-pass minutes/);
});

test('the same lesson in a locked unit fails as "locked: reported"', () => {
  const r = rowsOf({ ...zz, lockedUnits: [1] }, [L(1, 1, 'Everything', BIG, BIG_PATTERNS)]);
  assert.equal(r.size.status, 'FAILED');
  assert.equal(r.size.locked, true);
});

test('a lesson the adapter names as locked is locked, though its unit is not', () => {
  const lessons = [L(3, 6, 'Everything', BIG, BIG_PATTERNS), L(3, 7, 'Rest', ['tre'])];
  const plan = makePlan({ ctx: zz, order: { lessons }, sources: { lockedLessons: ['3.6'] } });
  assert.equal(plan.lesson(3, 6).locked, true);
  assert.equal(plan.lesson(3, 7).locked, false);
  assert.equal(checkLesson(plan, plan.lesson(3, 6)).size.locked, true);
});

// ---- rows a person judges

test('a judged row needs a reviewer: it is never proven or failed by the script, and keeps what the script counted', () => {
  const r = rowsOf({ ...zz, lockedUnits: [1] }, ZZ_BASE, { examples: { '1.2': ['Mi mangas la pano.', 'Vi drinkas.', 'Mi mangas.', 'Vi mangas la pano.', 'Mi drinkas.'] }, notes: { '1.2': 'Bread fills the verbs.' } });
  for (const row of ['purpose', 'everyday', 'place', 'same-day']) {
    assert.equal(r[row].status, 'UNKNOWN', row);
    assert.equal(r[row].level, 'judged', row);
    assert.match(r[row].evidence, /^needs a reviewer\. /, row);
    assert.equal(r[row].locked, undefined, row);
  }
  assert.equal(r['same-day'].data.passing, 5);
  assert.equal(r['same-day'].value, '5 of 5');
  assert.match(r['same-day'].evidence, /native-speaker reader/);
});

// ---- reason: reported

test('reason says whether the write-up has a note for the lesson, and never fails', () => {
  const plan = makePlan({ ctx: zz, order: { lessons: ZZ_BASE }, sources: { notes: { '1.2': 'Bread fills the verbs.' } } });
  const has = checkLesson(plan, plan.lesson(1, 2)).reason;
  const lacks = checkLesson(plan, plan.lesson(1, 1)).reason;
  assert.deepEqual([has.status, has.met, has.value], [null, true, 'recorded']);
  assert.deepEqual([lacks.status, lacks.met, lacks.value], [null, false, 'not recorded']);
});

// ---- verbs: the number of verbs, reported

test('one irregular verb with fillers that are not verbs keeps the verbs promise', () => {
  const r = rowsOf(fr, [L(1, 1, 'aller', 'aller, vais, vas, loin, pied')]).verbs;
  assert.equal(r.status, null);
  assert.equal(r.met, true);
  assert.equal(r.data.count, 1);
  assert.equal(r.value, '1');
});

test('an irregular verb sharing a lesson with another verb is reported, never failed', () => {
  const r = rowsOf(fr, [L(1, 1, 'aller and venir', 'aller, vais, venir, viens')]).verbs;
  assert.equal(r.status, null);
  assert.equal(r.level, 'reported');
  assert.equal(r.met, false);
  assert.equal(r.data.count, 2);
  assert.match(r.evidence, /aller/);
  assert.match(r.evidence, /reviewer/);
});

test('a set of regular verbs after their rule keeps the promise, with its count', () => {
  const lessons = [L(1, 1, 'parler', 'parle, parles', ['fr:cx:verb.er.present']), L(1, 2, 'verbs', 'aimer, danser, chanter')];
  const r = rowsOf(fr, lessons).verbs;
  assert.equal(r.met, true);
  assert.equal(r.data.count, 3);
  assert.match(r.evidence, /3 regular verbs/);
});

test('a set of regular verbs before their rule is reported', () => {
  const r = rowsOf(fr, [L(1, 1, 'verbs', 'aimer, danser')]).verbs;
  assert.equal(r.status, null);
  assert.equal(r.met, false);
});

test('a fixed phrase that holds a verb form teaches no verb', () => {
  const r = rowsOf(fr, [L(1, 1, 'Greetings', "bonjour, s'il vous plaît, au revoir")]).verbs;
  assert.equal(r.data.count, 0);
});

// ---- whole-sets: reported in full; a missing person of a verb stops no lesson

test("a verb whose present forms are all listed has a whole set", () => {
  const r = rowsOf(fr, [L(1, 1, 'aller', 'aller, vais, vas, va, allons, allez, vont')])['whole-sets'];
  assert.equal(r.status, null);
  assert.equal(r.level, 'reported');
  assert.equal(r.met, true);
  assert.equal(r.value, '1 of 1 whole');
});

test('a present form listed before the rest is reported with the lesson that finishes the set', () => {
  const lessons = [L(1, 1, 'This and that', 'ça, va (*ça va*)'), L(2, 1, 'aller', 'aller, vais, vas, allons, allez, vont')];
  const plan = makePlan({ ctx: fr, order: { lessons } });
  const first = checkLesson(plan, plan.lesson(1, 1))['whole-sets'];
  assert.equal(first.status, null);
  assert.equal(first.met, null, 'finished later: the script found the lesson, and the plan does not name it');
  assert.match(first.evidence, /Unit 2, Lesson 1 \(aller\)/);
  assert.equal(checkLesson(plan, plan.lesson(2, 1))['whole-sets'].met, true);
});

test('a set no lesson of the plan finishes is reported, never failed, and the missing forms are named', () => {
  const r = rowsOf(fr, [L(1, 1, 'aller', 'aller, vais, vas, va')])['whole-sets'];
  assert.equal(r.status, null);
  assert.equal(r.met, false);
  assert.equal(r.value, '0 of 1 whole');
  assert.match(r.evidence, /allons/);
  assert.match(r.evidence, /vont/);
});

test('regular verbs after their rule have whole sets with no form listed', () => {
  const lessons = [L(1, 1, 'parler', 'parle', ['fr:cx:verb.er.present']), L(1, 2, 'verbs', 'aimer, danser')];
  assert.equal(rowsOf(fr, lessons)['whole-sets'].met, true);
});

test('a form that belongs to a fixed phrase of the pack opens no set', () => {
  const r = rowsOf(fr, [L(1, 1, 'vouloir', 'vouloir, veux, veut, voulons, voulez, veulent, voudrais', ['fr:cx:chunk.je-voudrais'])])['whole-sets'];
  assert.equal(r.met, true);
});

test('a tense opened with some of its persons is not a whole set', () => {
  const lessons = [L(1, 1, 'être', 'être, suis, es, est [être], sommes, êtes, sont'), L(1, 2, 'was', 'étais, était')];
  const r = rowsOf(fr, lessons)['whole-sets'];
  assert.equal(r.met, false);
  assert.match(r.evidence, /étions/);
});

// ---- unit level

test('forms-in-a-row is the most new forms in three teaching lessons in a row, a number with no pass or fail', () => {
  const lessons = [
    L(1, 1, 'A', 'être, suis, sommes'), L(1, 2, 'Guide: x', '', [], { rule: 'r' }), L(1, 3, 'B', 'avoir, avons, avez, ont'),
    L(1, 4, 'C', 'chien'), L(1, 5, 'D', 'aller, vais'), L(1, 6, 'Reading', '', [], { extra: true }),
  ];
  const plan = makePlan({ ctx: fr, order: { lessons } });
  const r = checkUnit(plan, 1)['forms-in-a-row'];
  assert.equal(r.status, null, 'a number, neither proven nor failed');
  assert.equal(r.data.most, 5, 'lessons A, B and C list 2 + 3 + 0 forms; B, C and D list 3 + 0 + 1');
  assert.match(r.evidence, /Lesson 1 .* Lesson 4/);
});

test('comes-back is unknown when no reuse count is given, and never proven from that', () => {
  const plan = makePlan({ ctx: zz, order: { lessons: ZZ_BASE } });
  assert.equal(checkUnit(plan, 1)['comes-back'].status, 'UNKNOWN');
});
