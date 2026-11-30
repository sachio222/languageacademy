// review/make-checklist.mjs: what the native-speaker checklist takes from the order files and the write-ups, and that
// the committed checklists are in step with the data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pieces, sentencesIn } from '../make-checklist.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'make-checklist.mjs');

test('an example block becomes one row per sentence, French spacing before ? and ! included', () => {
  const line = '- 2: the unit\'s goal is to ask the price: *Le pain ? Un euro. Ce n\'est pas cher ! Ça coûte combien ?*';
  assert.deepEqual(sentencesIn(line), ['Le pain ?', 'Un euro.', 'Ce n\'est pas cher !', 'Ça coûte combien ?']);
});

test('a pattern name or a word in italics is not taken as a sentence', () => {
  const line = '- 6: *rien* and *jamais* come from Unit 3, and *ne … personne* came with Everyday Nouns: *Je n\'ai rien vu. Je n\'ai vu personne.*';
  assert.deepEqual(sentencesIn(line), ['Je n\'ai rien vu.', 'Je n\'ai vu personne.']);
});

test('a hesitation mark inside a sentence does not split it', () => {
  assert.deepEqual(sentencesIn('*Euh… on va où, d\'abord ? Ben, à la boulangerie.*'), ['Euh… on va où, d\'abord ?', 'Ben, à la boulangerie.']);
});

test('a spelling cell keeps its phrase in parentheses as context, and a bracketed headword name is dropped from the spelling', () => {
  assert.deepEqual(pieces('journée (*bonne journée*), coûter (*ça coûte combien ?*), cher'), [
    { spelling: 'journée', context: 'bonne journée' },
    { spelling: 'coûter', context: 'ça coûte combien ?' },
    { spelling: 'cher', context: '' },
  ]);
  assert.deepEqual(pieces(['fait [faire]', 'er']), [{ spelling: 'fait', context: '' }, { spelling: 'er', context: '' }]);
});

for (const lang of ['nb', 'fr']) {
  test(`the committed native-speaker checklist for ${lang} is in step with the data`, () => {
    const run = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', SCRIPT, lang, '--check'], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stdout + run.stderr);
  });
}
