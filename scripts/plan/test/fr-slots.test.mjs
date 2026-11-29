// The French slots and needs that reach counts by. A pattern counts the known words of its open slot, once what it
// needs is known: a relative clause counts the nouns it can follow, and only after the learner knows the pronoun
// word and can build the clause inside it. Each case below is read off the pattern's own label.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { roles } from '../method-score.mjs';

const G = join(import.meta.dirname, '..', '..', '..', 'curriculum-graph', 'languages', 'fr');
const read = (f) => JSON.parse(readFileSync(join(G, f), 'utf8'));
const graph = { headwords: read('headwords.json'), constructions: read('constructions.json'), paradigms: read('paradigms.json') };
const table = read('method-roles.json');
const r = roles(graph, table);
const cx = new Map(graph.constructions.map((c) => [c.id, c]));
const slots = (id) => [...r.patterns.get(`fr:cx:${id}`).slots].sort();
const needs = (id) => cx.get(`fr:cx:${id}`).needs;

test('a relative clause counts the nouns it follows, not the verbs inside it as well', () => {
  for (const id of ['relative.qui', 'relative.que', 'relative.dont', 'relative.ou', 'relative.lequel', 'relative.dont-noun', 'relative.auquel-duquel']) {
    assert.deepEqual(slots(id), ['N'], id);
  }
});

test('a headless relative (ce que, ce dont) follows no noun: it counts the verbs of its clause', () => {
  assert.deepEqual(slots('relative.ce-que'), ['V']);
  assert.deepEqual(slots('relative.ce-dont'), ['V']);
});

test('nominalisation says with a noun what a verb says: it counts verbs', () => {
  assert.deepEqual(slots('nominalisation'), ['V']);
});

test('a relative needs its pronoun word, which the learner has to be taught', () => {
  const word = { 'relative.qui': 'fr:lex:qui', 'relative.que': 'fr:lex:que', 'relative.dont': 'fr:lex:dont', 'relative.ou': 'fr:lex:ou.adverb', 'relative.lequel': 'fr:lex:lequel', 'relative.ce-que': 'fr:lex:ce.pronoun', 'demonstrative.pronoun': 'fr:lex:celui' };
  for (const [id, w] of Object.entries(word)) {
    assert.ok(graph.headwords.some((h) => h.id === w), `${w} is a headword`);
    assert.ok(needs(id).includes(w), `${id} needs ${w}`);
  }
});

test('que needs the subject pronouns: the subject after it must be a pronoun, by its label', () => {
  assert.ok(needs('relative.que').includes('fr:cx:pronoun.subject'));
});

test('dont replaces de + what follows: it needs de and a word that takes de; ce que / ce qui are built on que and qui', () => {
  assert.ok(needs('relative.dont').includes('fr:lex:de'));
  assert.ok(!needs('relative.dont').includes('fr:cx:contraction.de'), 'du and des never appear in a dont clause');
  const carriers = r.patterns.get('fr:cx:relative.dont').carriers;
  for (const w of ['fr:lex:parler', 'fr:lex:besoin']) assert.ok(carriers.includes(w), `${w} carries dont`);
  assert.ok(needs('relative.ce-que').includes('fr:cx:relative.que'));
  assert.ok(needs('relative.ce-que').includes('fr:cx:relative.qui'));
});
