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

// A homograph: blipi is a form of blip and of blop, and reads as blip, the first headword the forms file lists it under.
// An order file may name the headword its lesson teaches: `blipi [blop]`.
test('a spelling that names its headword in square brackets reads as that headword alone', () => {
  assert.deepEqual(R.read('blipi [blop]'), { ids: ['zz:lex:blop'], isForm: true, unread: [] });
  assert.deepEqual(R.read('blipi [blip]'), { ids: ['zz:lex:blip'], isForm: true, unread: [] });
  assert.deepEqual(R.word('blipi [blop]'), { ids: ['zz:lex:blop'], isForm: true });
  assert.deepEqual(R.read('blip [blip]'), { ids: ['zz:lex:blip'], isForm: false, unread: [] }, 'the lemma itself is no form');
  assert.deepEqual(R.read('kalo [kala]'), { ids: ['zz:lex:kala'], isForm: true, unread: [] }, 'a form the paradigms generate');
  assert.deepEqual(R.read('blipi [zz:lex:blop]'), { ids: ['zz:lex:blop'], isForm: true, unread: [] }, 'a whole headword id names it too');
});

test('a named headword is read even where the graph leaves that form out; a name with no headword is not read', () => {
  // A graph may leave a homograph's form out on purpose (French lists no je suis for suivre, so that every table with
  // je suis does not credit suivre); the order's name is what says the lesson teaches it.
  assert.deepEqual(R.read('blipi [kala]'), { ids: ['zz:lex:kala'], isForm: true, unread: [] });
  assert.equal(R.read('blipi [zork]'), null);
});

test('naming a headword changes nothing else: the spelling splits, strips and keys as its bare text', () => {
  assert.equal(R.word('blipi')?.ids[0], 'zz:lex:blip', 'the bare spelling still reads as before');
  assert.deepEqual(R.spellings('blipi [blop], blop (*a note*)'), ['blipi [blop]', 'blop']);
  assert.equal(R.bare('blipi [blop]'), 'blipi');
  assert.equal(R.bare('ka tu'), 'ka tu');
  assert.equal(R.key('Blipi [blop]'), 'blipi');
  assert.deepEqual(R.word(R.strip('Mi blipi [blop]')), { ids: ['zz:lex:blop'], isForm: true });
});

// A row prefix comes off only as a whole word: before a space, or straight after an apostrophe. French found the
// strip without a boundary reading onze as on + ze, jeunes as je + unes and ils parlent as il + s parlent.
const P = makeResolver({ graph, pack: { ...pack, rowPrefixes: ['mi', "m'", 'ka', 'kas'] } });

test('a row prefix comes off only before a space or after an apostrophe', () => {
  assert.equal(P.strip('mi blip'), 'blip');
  assert.equal(P.strip("m'blip"), 'blip');
  assert.equal(P.strip('mila'), 'mila', 'a word that starts with a prefix keeps its start');
  assert.equal(P.strip('kas blop'), 'blop', 'the longer prefix is tried when the shorter one is no whole word');
  assert.equal(P.strip('kala'), 'kala');
});

// A spelling written with a capital that the graph's names hold, and that is no headword's lemma, is a name: read,
// with no headword, before the forms and the fallbacks (French: France, which a fallback read as the noun franc, and
// Marie, which the form index reads as a form of marier).
const N = makeResolver({ graph: { ...graph, names: new Set(['blop', 'ana', 'kalo']) }, pack });

test('a capitalised spelling the names hold reads as a name, with no headword; lower case reads as before', () => {
  assert.deepEqual(N.word('Ana'), { ids: [], isForm: false, name: true });
  assert.deepEqual(N.read('Ana'), { ids: [], isForm: false, name: true, unread: [] });
  assert.deepEqual(N.word('Blop'), { ids: ['zz:lex:blop'], isForm: false }, 'a lemma wins over a name');
  assert.deepEqual(N.word('Kalo'), { ids: [], isForm: false, name: true }, 'a name wins over a generated form');
  assert.deepEqual(N.word('kalo'), { ids: ['zz:lex:kala'], isForm: true });
  assert.equal(N.word('ana'), null);
});
