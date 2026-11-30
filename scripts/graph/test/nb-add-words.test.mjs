// The Norwegian word files are the shared word builder's output: rebuilding every word of word-list.json from the list
// alone gives headwords.json and forms.json byte for byte, with each et noun's gender n and each ID folded the
// Norwegian way (æ, ø and å kept). So `pnpm graph:add-words nb` builds the pack, with no Norwegian builder of its own.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addWords, langDir, loadRules, readLanguage } from '../add-words.mjs';

const sorted = (value) => {
  if (Array.isArray(value)) return value.map(sorted);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((k) => [k, sorted(value[k])]));
  return value;
};
const asFile = (rows) => `${JSON.stringify(sorted(rows), null, 2)}\n`;

test('nb: the word list alone rebuilds headwords.json and forms.json byte for byte', async () => {
  const { list, data } = readLanguage('nb');
  const out = addWords({ lang: 'nb', list, data: { ...data, headwords: [], forms: [] }, rules: await loadRules('nb') });
  assert.equal(out.added.headwords, list.length);
  assert.equal(asFile(out.headwords), readFileSync(join(langDir('nb'), 'headwords.json'), 'utf8'));
  assert.equal(asFile(out.forms), readFileSync(join(langDir('nb'), 'forms.json'), 'utf8'));
});
