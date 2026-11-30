// new-language: write a starter pack for a language that has none, and the brief that says how to fill it.
//
//   node scripts/plan/accept/new-language.mjs <lang> --native <code> [--recipes-from <lang>] [--repo <root>]
//   Exit 0 written, 1 refused (a code that is not two or three lowercase letters, or a pack that already exists).
//
// It writes every file of the pack contract (pack-contract.mjs) in an empty or skeleton shape, a pack.json that marks
// each file a draft, and curriculum-graph/languages/<lang>/PACK-BRIEF.md: for each file, in the contract's order,
// what goes in it, its sources, how pack-check judges it and what a native speaker signs off. The recipes are copied
// from an existing language (the configured default unless --recipes-from names another), as the contract says.
// pack-check fails on the starter until each file is filled; the brief lists the files in the order to fill them.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve as resolvePath, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defaultLanguage } from '../../graph/language.mjs';
import { codeDir, FILL, packFiles } from './pack-contract.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOOLS_ROOT = resolvePath(HERE, '..', '..', '..');
const SHARED_GRAPH = join(TOOLS_ROOT, 'scripts', 'graph');
const json = (x) => `${JSON.stringify(x, null, 2)}\n`;
const toPosix = (p) => p.split(sep).join('/');

const baseline = (lang, kind) => ({
  schema: 'la-baseline@1', language: lang, kind, label: kind,
  about: `The ${kind === 'book' ? 'textbook' : 'app'} order of the acceptance run. Each move puts a pattern at unit \`unit\` of its level's units, with the source's own words in quote.`,
  source: { title: '', publisher: '', year: null, url: '', retrieved: '' },
  levels: {},
  moves: [],
});

// The starter language module: words are runs of letters, forms come from the shared form index, answers are checked
// as plain text. It loads, so the rest of the pack can be checked, and its FILL: lines name what each language decides.
function languageModule(lang, dir) {
  const shared = (name) => { const r = toPosix(relative(dir, join(SHARED_GRAPH, name))); return r.startsWith('.') ? r : `./${r}`; };
  return `// The language module of ${lang} (scripts/graph/language.mjs lists the members). Written by new-language as a start:
// words are runs of letters, forms come from the shared form index (scripts/graph/forms.mjs), answers are checked as
// plain text, and there is no dictionary. Replace each FILL: line with what ${lang} needs, then delete the marker.
import { fold, norm } from '${shared('fold.mjs')}';
import { makeForms } from '${shared('forms.mjs')}';

// FILL: how ${lang} text splits into words. A language written without spaces splits by longest match against the
// form index, the names and the script list (design section 4.1).
const RUN = /\\p{L}+(?:['’]\\p{L}+)*/gu;

function tokenize(text) {
  const tokens = [];
  let sentence = 0;
  let prev = 0;
  const source = String(text).normalize('NFC');
  for (const m of source.matchAll(RUN)) {
    if (tokens.length && /[.!?\\n]/.test(source.slice(prev, m.index))) sentence += 1;
    prev = m.index + m[0].length;
    tokens.push({ surface: m[0], norm: norm(m[0]), fold: fold(m[0]), clitic: false, sentence });
  }
  return tokens;
}

// FILL: a test that a whole string is in the learner's language and holds no ${lang} text.
const isNativeText = () => false;
const targetIn = (text, _mode, isWord) => (tokenize(text).some((t) => isWord?.(t.fold)) ? [String(text).trim()] : []);
const plain = (s) => String(s).trim().toLowerCase().replace(/[\\s.!?]+$/, '');
function checkAnswer(item, typed, ctx = {}) {
  const right = ctx.blank != null ? item.blanks?.[ctx.blank] : item;
  return [right?.answer, ...(right?.accept ?? [])].filter(Boolean).some((a) => plain(a) === plain(typed));
}

export default {
  code: '${lang}',
  locale: '${lang}',
  exampleWord: 'FILL: a headword key of ${lang}',
  fold, norm, tokenize, lenient: (t) => String(t),
  ...makeForms({ fold, norm }),
  isNativeText, targetIn,
  targetWordTest: (graph, index) => (key) => graph.names.has(key) || index.has(key),
  checkAnswer,
  dictionaryForms: async () => new Set(),
  popupKeys: (t) => [t.fold, t.fold],
};
`;
}

const inflectModule = (lang) => `// Inflection rules of ${lang} for the word builder (scripts/graph/add-words.mjs): which paradigms a new word takes,
// and the spellings no paradigm builds, as [cell, spelling] pairs.
export function inflect(entry) {
  // FILL: return the ${lang} paradigms for entry.pos and entry.lemma (ids from paradigms.json), and its irregular cells.
  return { paradigms: [], cells: [] };
}
`;

const notes = (lang) => `# Writing notes for ${lang}

${FILL} the country where the course is set, and the variety of ${lang} it teaches.

## Cast

${FILL} the lead of the story, a native of the country whose first name reads as from there, and the people around them. Every name goes in curriculum-graph/languages/${lang}/names.json.

## Country and culture

${FILL} what a lesson writer needs to know about the country, each note with its source.
`;

export function brief({ lang, native, files }) {
  const out = [
    `# Filling the ${lang} language pack`,
    '',
    `A language pack holds everything one language gives the plan tools: its words, forms and patterns, how its patterns fill a sentence, two outside orders of the same items, its warm-up words, its names and its own code. With a pack that passes \`pack-check\`, a planner can write order files for Units 1 to N, and one acceptance run accepts or rejects each unit by the same measure the other languages use. The learner's language is ${native}.`,
    '',
    `This brief takes each file in the order to fill it. Each section says what goes in the file, where its content may come from, how \`pack-check\` judges it and what a native speaker signs off. Check the pack after each file:`,
    '',
    '```',
    `node scripts/plan/accept/pack-check.mjs ${lang}`,
    '```',
    '',
    'It prints one line for each problem, naming the file, and ends with `ok` when the pack is whole.',
    '',
    'Rules for every file:',
    '',
    '- Content comes from open corpora, openly licensed lists or published books and courses. Name each source with its URL and the date it was read.',
    `- Frequency values never enter the repository. The frequency file stays on the machine; the pack holds only its checksum (\`frequency.json\`).`,
    '- `pack.json` records each file as `draft` (a model or a person wrote it), `checked` (pack-check passed with it) or `reviewed` (a signed review record names it). A model may set draft and checked, never reviewed. A reviewed file that changes goes back to checked.',
    '- Nothing a model writes is accepted on its word: a unit is accepted only by a reviewer\'s rerun of the acceptance run.',
    '',
  ];
  for (const f of files) {
    out.push(`## \`${f.path}\` (${f.required ? 'required' : 'optional'}${f.emptyOk ? ', may stay empty' : ''})`, '');
    out.push(`- **What goes in it.** ${f.what}`);
    out.push(`- **Sources.** ${f.sources}`);
    out.push(`- **How pack-check judges it.** ${f.judged}`);
    out.push(`- **Native-speaker sign-off.** ${f.signoff}`, '');
  }
  out.push('## When pack-check prints ok', '',
    '1. Set each file\'s status in `pack.json` to `checked`, with the date.',
    `2. Plan Unit 1 with the \`plan-language-course\` skill: the warm-up lesson first, then each lesson by the largest gain in sentences. Write each unit as an order file in \`content/${lang}/orders/\`, and write the prediction before any run.`,
    `3. Run the acceptance run: \`node scripts/plan/accept/accept.mjs ${lang} content/${lang}/orders/unit1.json 1\`. With \`acceptance.reference\` set to \`book\` in settings.json, it compares the plan with the textbook baseline, takes costs from the recipe time constants, and runs two negative controls that must fail.`,
    `4. List each accepted run in \`content/${lang}/orders/runs.json\`, then record it: \`node scripts/plan/accept/verify.mjs ${lang} --record\`. A reviewer reruns \`node scripts/plan/accept/verify.mjs ${lang}\` and must see REPRODUCED.`,
    '');
  return out.join('\n');
}

export function newLanguage({ repoRoot, lang, native, recipesFrom = defaultLanguage(), today = new Date().toISOString().slice(0, 10) }) {
  if (!/^[a-z]{2,3}$/.test(String(lang))) return { ok: false, message: `language code must be two or three lowercase letters, not ${JSON.stringify(lang)}` };
  if (!/^[a-z]{2,3}$/.test(String(native))) return { ok: false, message: `--native must name the learner's language as two or three lowercase letters, not ${JSON.stringify(native)}` };
  const g = join(repoRoot, 'curriculum-graph', 'languages', lang);
  if (existsSync(g)) return { ok: false, message: `${lang} already has a pack (${g}); new-language writes only a new one` };
  const recipes = join(TOOLS_ROOT, 'content', recipesFrom, 'recipes');
  if (!existsSync(recipes)) return { ok: false, message: `no recipes to copy: expected ${recipes}` };
  const files = packFiles({ lang, native });
  const P = new Map(files.map((f) => [f.key, f.path]));
  const write = (key, body) => { const file = join(repoRoot, P.get(key)); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, body); };
  for (const key of ['word-list', 'headwords', 'forms', 'paradigms', 'constructions', 'names', 'warm-up']) write(key, json([]));
  write('course-map', json({}));
  write('method-roles', json({
    note: `How the ${lang} patterns map to the roles of the teaching method (scripts/plan/method-score.mjs). Families are the text of a construction id before its first dot.`,
    kernelNeededBy: 8, kernelVerbNeeds: 3, chunkFamilies: ['chunk'], guideCovered: { prefixes: [], levels: [], ids: [] },
    wrapperFamilies: [], wrapperIds: [], operatorFamilies: [], slotExact: {}, slotFamily: { chunk: [] }, slotDefault: ['V'],
    wordClass: {}, roleExact: {}, frameVerbs: {}, markers: {}, selfPredicating: [],
  }));
  write('settings', json({
    levelOrder: 'off', rowPrefixes: [], sentenceForms: { cells: [], paradigms: [] }, formPatterns: {},
    regularForms: { cells: [], suffixes: [] }, whyPatterns: [], acceptance: { reference: 'book' },
  }));
  write('book', json(baseline(lang, 'book')));
  write('app', json(baseline(lang, 'app')));
  write('frequency', json({ schema: 'la-frequency-pin@1', language: lang, file: `${lang}.tsv`, sha256: '', source: '' }));
  write('level-A1', json({ lang, level: 'A1', status: 'draft', frozen: null, words: [], constructions: [] }));
  const code = join(repoRoot, codeDir(lang));
  write('language', languageModule(lang, code));
  write('inflect', inflectModule(lang));
  write('course', json({ schema: 'la-course@1', language: lang, native, units: [], shelf: { pages: [], opens_words: [] }, retired: [] }));
  mkdirSync(join(repoRoot, 'content', lang), { recursive: true });
  cpSync(recipes, join(repoRoot, 'content', lang, 'recipes'), { recursive: true });
  write('writing-notes', notes(lang));
  const entries = {};
  for (const f of files) if (f.key !== 'pack' && existsSync(join(repoRoot, f.path))) entries[f.path] = { status: 'draft', by: 'new-language', date: today, source: f.key.startsWith('recipe-') ? `copied from content/${recipesFrom}/recipes` : 'starter written by new-language; not filled yet' };
  write('pack', json({ schema: 'la-pack@1', lang, native, files: entries }));
  writeFileSync(join(g, 'PACK-BRIEF.md'), brief({ lang, native, files }));
  return { ok: true, message: `wrote the ${lang} starter pack (${Object.keys(entries).length + 1} files) and ${toPosix(relative(repoRoot, join(g, 'PACK-BRIEF.md')))}; fill the files in the brief's order and run pack-check ${lang} after each` };
}

export function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? TOOLS_ROOT);
  const native = take('--native');
  const recipesFrom = take('--recipes-from') ?? undefined;
  const [lang] = argv;
  if (!lang || !native) { process.stderr.write('usage: node scripts/plan/accept/new-language.mjs <lang> --native <code> [--recipes-from <lang>] [--repo <root>]\n'); return 1; }
  const r = newLanguage({ repoRoot, lang, native, recipesFrom });
  (r.ok ? process.stdout : process.stderr).write(`${r.message}\n`);
  return r.ok ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
