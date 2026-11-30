// The acceptance tools are shared by every language: no language's ids, codes, paths, words or sources in their source.
// A language supplies all of that in its pack (curriculum-graph/languages/<lang>/, content/<lang>/orders/).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'accept');
const TOOLS = ['accept.mjs', 'base.mjs', 'audit.mjs', 'resolve.mjs', 'pack.mjs', 'guides.mjs', 'guide-sweep.mjs', 'reuse.mjs', 'verify.mjs',
  'score.mjs', 'book.mjs', 'pack-contract.mjs', 'pack-check.mjs', 'new-language.mjs'];

// What a French literal looks like in code or a comment. Each line: a name for the report, and the pattern.
const FRENCH = [
  ['an id with the code fr', /\bfr:(lex|cx|form|name|snd|scr|reg):/],
  ['the code fr as a string', /(['"`])fr\1/],
  ['a path through a fr folder', /\/fr\//],
  ['a French subject pronoun', /\b(je|tu|nous|vous|ils|elles)\b/],
  ['a French verb ending table', /\b(issons|issez|issent|erais|erait|aient)\b/],
  ['a French tense or pattern name', /\b(imparfait|conditionnel|futur-simple|passe-compose|gerondif|subj\.il-faut|q\.inversion|pronoun\.subject|verb\.(er|ir|re))\b/],
  ['a French baseline source', /\b(Édito|Edito|EDITO|Didier|Duolingo|DUOLINGO)\b/],
  ['a French locale', /localeCompare\([^)]*['"]fr['"]/],
  ['a path to one machine', /\/Users\/|\/home\/[a-z]/],
];

test('the acceptance tools are in scripts/plan/accept', () => {
  for (const f of TOOLS) assert.ok(existsSync(join(DIR, f)), `scripts/plan/accept/${f} is missing`);
});

test('no acceptance tool holds a French literal or a path to one machine', () => {
  const found = [];
  for (const f of readdirSync(DIR).filter((x) => x.endsWith('.mjs'))) {
    readFileSync(join(DIR, f), 'utf8').split('\n').forEach((line, i) => {
      for (const [what, re] of FRENCH) if (re.test(line)) found.push(`${f}:${i + 1} ${what}: ${line.trim().slice(0, 120)}`);
    });
  }
  assert.deepEqual(found, []);
});
