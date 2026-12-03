// The French adapter reads what the French plan keeps outside the order file: the write-ups' notes and example
// sentences, the example files of Units 16 on, and the drafted readings. These tests use small made-up write-ups, so
// they run on any machine; the last one reads the real files when the planning notes are on this machine.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { STEM_RULES, castNames, parseExamplesFile, parseWriteup, plannedThrough, readingText, sources, vaultDir } from '../adapters/fr.mjs';
import { REPO_ROOT } from '../rows.mjs';

const MD = [
  '## Unit 2 (locked by Jake, 2026-11-28)',
  '',
  '| Lesson | Module | New words | Count |',
  '',
  '## Unit 3 (planned 2026-11-28, passes every check; for Jake)',
  '',
  'Why it is faster:',
  '- **Not a lesson note.** *Je vais voir la mer.*',
  '',
  "Each lesson's place and fillers (causes from the worked examples):",
  '',
  '- 1: *au* and *à la* need places to point at: *Il est au bureau. Elle est à l\'école.*',
  '- 2: no sentence here, only the mention *je parle un peu français* and the word *loin*.',
  '- 6 and 7: locked by Jake, unchanged: *Je pars bientôt. Tu pars ce soir ?* Lesson 7 closes on a date: *Ça suffit. Je m\'en vais !*',
  '- 8 and 9: the forms of *prendre* with a prefix: *Je ne comprends pas.* Then: *Tu as demandé ?*',
  '- 10 to 12: these follow. 10: *Je vis à Lille.* 11: *Tu as bien dormi ?* 12: *Le chat dort.*',
  '',
  '**Reuse.** All words come back: *Not an example.*',
  '',
  '## Unit 4 (withdrawn proposal, 2026-11-28)',
  '',
  "Each lesson's place and fillers:",
  '- 1: *Je suis retiré.*',
  '',
  '## Unit 27 (DRAFT, NOT REVIEWED: version A)',
  "Each lesson's place and fillers. The days fix the order.",
  '- 1: *Un brouillon.*',
].join('\n');

test('the adapter gives the imperfect as a tense built on the stem of the nous present form', () => {
  assert.deepEqual(STEM_RULES, [{ tense: 'impf', stemOf: 'prs.1pl', less: 'ons', endings: { '1sg': 'ais', '2sg': 'ais', '3sg': 'ait', '1pl': 'ions', '2pl': 'iez', '3pl': 'aient' } }]);
  assert.equal(sources({ repoRoot: REPO_ROOT }).stemRules, STEM_RULES, 'with or without the planning notes on this machine');
});

test('a lesson note is the bullet of its number under "Each lesson\'s place and fillers" of a planned unit', () => {
  const { notes } = parseWriteup(MD);
  assert.match(notes['3.1'], /need places to point at/);
  assert.deepEqual(Object.keys(notes).sort(), ['3.1', '3.10', '3.11', '3.12', '3.2', '3.6', '3.7', '3.8', '3.9']);
});

test('an example is an italic run that ends as a sentence; a word or phrase in italics is not one', () => {
  const { examples } = parseWriteup(MD);
  assert.deepEqual(examples['3.1'], ["Il est au bureau. Elle est à l'école."]);
  assert.equal(examples['3.2'], undefined);
});

test('in a note for two lessons, sentences before the text names the later lesson belong to the first', () => {
  const { examples } = parseWriteup(MD);
  assert.deepEqual(examples['3.6'], ['Je pars bientôt. Tu pars ce soir ?']);
  assert.deepEqual(examples['3.7'], ["Ça suffit. Je m'en vais !"]);
});

test('a note for several lessons that names none of them gives its sentences to each, and says they are recorded together', () => {
  const { examples, joint } = parseWriteup(MD);
  assert.deepEqual(examples['3.8'], ['Je ne comprends pas.', 'Tu as demandé ?']);
  assert.deepEqual(examples['3.9'], ['Je ne comprends pas.', 'Tu as demandé ?']);
  assert.deepEqual(joint['3.8'], ['3.8', '3.9']);
  assert.deepEqual(joint['3.9'], ['3.8', '3.9']);
  assert.equal(joint['3.6'], undefined, 'the note of Lessons 6 and 7 says where Lesson 7 starts');
});

test('a lesson named in passing inside a note does not split it', () => {
  const md = ['## Unit 9 (planned 2026-11-28)', "Each lesson's place and fillers:", '- 5 and 6: place words: *Le tableau est au-dessus du lit.* Then: *Le café est en face du jardin.* Units 7 and 8 use it; Lesson 6 lists it (Lesson 5).'].join('\n');
  const { examples, joint } = parseWriteup(md);
  assert.deepEqual(examples['9.5'], examples['9.6']);
  assert.deepEqual(joint['9.5'], ['9.5', '9.6']);
});

test('the reuse report reads a note for several lessons at the last of them', () => {
  const { mentions } = parseWriteup(MD);
  assert.equal(mentions.find((m) => m.text === 'Je ne comprends pas.').lesson, 9);
});

test('the cast names of a drafted reading are names', () => {
  assert.deepEqual(castNames('# Reading 21\n\nCast names: Pierre, Malik, in, Belleville, Saint-Denis\n\n## Text\n'), ['Pierre', 'Malik', 'Belleville', 'Saint-Denis']);
});

test('a number and a colon inside a note moves to that lesson', () => {
  const { examples } = parseWriteup(MD);
  assert.deepEqual([examples['3.10'], examples['3.11'], examples['3.12']], [['Je vis à Lille.'], ['Tu as bien dormi ?'], ['Le chat dort.']]);
});

test('withdrawn and draft units give nothing, and plannedThrough is the last planned unit', () => {
  const { notes, examples } = parseWriteup(MD);
  assert.equal(notes['4.1'], undefined);
  assert.equal(examples['27.1'], undefined);
  assert.equal(plannedThrough([MD]), 3);
});

test('the mentions the reuse report counts are every italic run of a note with a space or sentence mark', () => {
  const { mentions } = parseWriteup(MD);
  assert.ok(mentions.some((m) => m.unit === 3 && m.lesson === 2 && m.text === 'je parle un peu français'));
  assert.ok(!mentions.some((m) => m.text === 'loin'));
  assert.ok(!mentions.some((m) => m.text === 'Je vais voir la mer.'), 'outside the list of lesson notes');
});

test('an examples file gives each line to its lesson', () => {
  assert.deepEqual(parseExamplesFile('1|Bonjour, Maya !\n2|Ça va ?\n1|Oui, merci.\n\n', 16), { '16.1': ['Bonjour, Maya !', 'Oui, merci.'], '16.2': ['Ça va ?'] });
});

test('a drafted reading gives its text without the English lines', () => {
  const md = ['# Reading 20', 'Cast names: Marc', '## Text', '', 'Une fuite le dimanche soir.', '> A leak on a Sunday evening.', '', 'Reste calme, se dit Marc.', '> Stay calm.', '', '## Questions', '1. Qui ?'].join('\n');
  assert.deepEqual(readingText(md), ['Une fuite le dimanche soir.', 'Reste calme, se dit Marc.']);
});

test('the real French sources: the two partir lessons are locked by the adapter, and the plan is read through Unit 26', { skip: !existsSync(vaultDir(REPO_ROOT)) && 'the planning notes are not on this machine' }, () => {
  const s = sources({ repoRoot: REPO_ROOT });
  assert.equal(s.available, true);
  assert.deepEqual(s.lockedLessons, ['3.6', '3.7']);
  assert.equal(s.plannedThrough, 26);
  assert.match(s.orderFile(), /unit26\.json$/);
  assert.ok(s.examples['3.6'].length > 0 && s.examples['16.1'].length > 0);
  assert.ok(s.notes['26.1']);
  assert.ok(s.gaps.some((g) => /plan-state\.json/.test(g)));
  assert.ok(s.names.includes('Monique') && s.names.includes('Proust'));
  assert.deepEqual(s.joint['9.5'], ['9.5', '9.6']);
});
