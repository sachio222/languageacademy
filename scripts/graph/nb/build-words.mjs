// Builds the Norwegian headwords.json and forms.json from word-list.json with the shared word builder
// (scripts/graph/add-words.mjs addWords), for as long as that builder knows only the genders m, f and m/f.
//   node scripts/graph/nb/build-words.mjs
// Norwegian has a third gender, neuter (et). The shared builder refuses gender "n" (add-words.mjs GENDERS), so
// `pnpm graph:add-words nb` stops on the first et noun. This file hands the builder each neuter noun as "m" and
// writes "n" back into the headword it returns; nothing else differs from add-words. The change the shared builder
// needs, and its failing test, are in scripts/graph/nb/shared-changes/. Delete this file once add-words takes "n".
// Like add-words, it adds only words not yet in headwords.json, so a second run changes nothing.
import { join } from 'node:path';
import { addWords, langDir, readLanguage } from '../add-words.mjs';
import { writeSortedJson } from '../write-json.mjs';
import * as rules from './inflect.mjs';

const { list, data } = readLanguage('nb');
const neuter = new Set(list.filter((e) => e.gender === 'n').map((e) => `${e.lemma}|${e.pos}`));
// inflect.mjs reads the true gender, so the rules get the original entry by lemma and part of speech.
const byKey = new Map(list.map((e) => [`${e.lemma}|${e.pos}`, e]));
const shim = { inflect: (e, rulesOf) => rules.inflect(byKey.get(`${e.lemma}|${e.pos}`) ?? e, rulesOf) };
const asBuilt = list.map((e) => (e.gender === 'n' ? { ...e, gender: 'm' } : e));
const out = addWords({ lang: 'nb', list: asBuilt, data, rules: shim });
for (const h of out.headwords) if (neuter.has(`${h.lemma}|${h.pos}`)) h.gender = 'n';
writeSortedJson(join(langDir('nb'), 'headwords.json'), out.headwords);
writeSortedJson(join(langDir('nb'), 'forms.json'), out.forms);
console.log(`build-words nb: ${out.added.headwords} headwords and ${out.added.forms} irregular forms added`);
