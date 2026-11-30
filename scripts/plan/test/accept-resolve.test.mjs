// The acceptance run's spelling reader (scripts/plan/accept/resolve.mjs) on a small graph of the fixture language zz
// (scripts/graph/test/fixtures/lang-zz): a spelling is read whole first, then word by word, and a phrase with a part
// the graph cannot read is reported with that part, never read as if the part were not there.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { language } from '../../graph/language.mjs';
import { makeResolver } from '../accept/resolve.mjs';

const ZZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'graph', 'test', 'fixtures', 'lang-zz', 'language.mjs');
const L = language('zz', ZZ);
const hw = (key, lemma, pos = 'noun', paradigms = []) => ({ id: `zz:lex:${key}`, lemma, pos, paradigms });
const graph = {
  lang: 'zz', language: L,
  headwords: [hw('blip', 'blip'), hw('blop', 'blop'), hw('ka-tu', 'ka tu'), hw('sema', 'sema', 'verb', ['zz:cx:verb.a']), hw('semo', 'semo'), hw('kala', 'kala', 'verb', ['zz:cx:verb.a'])],
  forms: [{ id: 'zz:form:blip.pl', of: 'zz:lex:blip', cell: 'pl', surface: 'blipi' }, { id: 'zz:form:blop.pl', of: 'zz:lex:blop', cell: 'pl', surface: 'blipi' }],
  nodes: new Map([['zz:cx:verb.a', { id: 'zz:cx:verb.a', rules: [{ cell: 'prs.1sg', strip: 'a', add: 'o' }] }]]),
  names: new Map(),
};
const pack = { rowPrefixes: ['mi'], fallbacks: { kept: {}, unreadable: { blopa: { ids: ['zz:lex:blop'], form: true, why: 'test' } } } };
const R = makeResolver({ graph, pack });

test('a lemma is read as every headword with that lemma, and is no form', () => {
  assert.deepEqual(R.word('blip'), { ids: ['zz:lex:blip'], isForm: false });
});

test('a whole fixed spelling is read before its parts', () => {
  assert.deepEqual(R.read('ka tu'), { ids: ['zz:lex:ka-tu'], isForm: false, unread: [] });
});

test('an irregular form reads as the first headword the forms file lists it under', () => {
  assert.deepEqual(R.word('blipi'), { ids: ['zz:lex:blip'], isForm: true });
});

test('a generated form reads through the form index, before any fallback', () => {
  assert.deepEqual(R.word('semo'), { ids: ['zz:lex:semo'], isForm: false }, 'a lemma wins over a generated form');
  assert.deepEqual(R.word('kalo'), { ids: ['zz:lex:kala'], isForm: true });
  assert.deepEqual(R.word('Sema'), { ids: ['zz:lex:sema'], isForm: false });
});

test('a fallback reads only what the form index cannot read', () => {
  assert.deepEqual(R.word('blopa'), { ids: ['zz:lex:blop'], isForm: true });
});

test('a phrase is read word by word, and a part the graph cannot read is reported, not dropped', () => {
  assert.deepEqual(R.read('blip blop'), { ids: ['zz:lex:blip', 'zz:lex:blop'], isForm: false, unread: [] });
  assert.deepEqual(R.read('blip zork blop'), { ids: ['zz:lex:blip', 'zz:lex:blop'], isForm: false, unread: ['zork'] });
  assert.equal(R.read('zork'), null, 'one word the graph cannot read is not read at all');
});

test('a row prefix is stripped from a table row as the pack lists it', () => {
  assert.equal(R.strip('Mi blip'), 'blip');
});

test('a spellings cell splits on commas outside brackets, and drops notes and asterisks', () => {
  assert.deepEqual(R.spellings('blip (*a note, with a comma*), *blop*, ka tu'), ['blip', 'blop', 'ka tu']);
  assert.deepEqual(R.spellings(['blip', 'blop']), ['blip', 'blop']);
});
