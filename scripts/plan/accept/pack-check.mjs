// pack-check: is one language's pack whole? Every required file of the pack contract (pack-contract.mjs) is there
// and well formed, and every cross-reference resolves: forms point to headwords, paradigms exist, constructions'
// needs and slots name real items, the baselines name real patterns and carry their sources, the warm-up words and
// the names are in the graph, and the pack's code imports nothing it has not declared.
//
//   node scripts/plan/accept/pack-check.mjs <lang> [--native <code>] [--repo <root>]
//   prints one line per problem, "<file>: <what is wrong>", then "ok" or the number of problems; notes start "note:".
//   Exit 0 ok, 1 problems, 2 no such pack (or a language code that is not two or three lowercase letters).
//
// checkPack({ repoRoot, lang, native?, frequencyDir? }) -> { problems: [{ file, message }], notes: [text] }
// It reads files only; it writes nothing.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve as resolvePath, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { language } from '../../graph/language.mjs';
import { loadGraph } from '../../graph/load.mjs';
import { validateGraph } from '../../graph/validate.mjs';
import { matchPattern } from '../../graph/detect.mjs';
import { checkPairShape } from '../../graph/pairs.mjs';
import { coreListStatusProblem, LEVELS, validCefrSource } from '../../graph/levels-data.mjs';
import { validateRecipe, validateTime } from '../../content/schema/recipe.mjs';
import { frequencyDir as defaultFrequencyDir } from '../frequency.mjs';
import { codeDir, FILL, packFiles, STATUSES } from './pack-contract.mjs';
import { PackError } from './pack.mjs';
import { makeResolver, spellings } from './resolve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOOLS_ROOT = resolvePath(HERE, '..', '..', '..');
const SHARED_GRAPH = join(TOOLS_ROOT, 'scripts', 'graph');
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const text = (x) => typeof x === 'string' && x.trim() !== '';
const isDate = (x) => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
const sha = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const inside = (dir, p) => { const r = relative(dir, p); return r === '' || (!r.startsWith('..') && !isAbsolute(r)); };
const toPosix = (p) => p.split(sep).join('/');

export async function checkPack({ repoRoot, lang, native: nativeArg, frequencyDir = defaultFrequencyDir() }) {
  if (!/^[a-z]{2,3}$/.test(String(lang))) throw new PackError(`language code must be two or three lowercase letters, not ${JSON.stringify(lang)}`);
  const g = `curriculum-graph/languages/${lang}`;
  if (!existsSync(join(repoRoot, g))) throw new PackError(`no pack for ${lang}: expected ${join(repoRoot, g)}`);
  const problems = [];
  const notes = [];
  const bad = (file, message) => problems.push({ file, message });
  const abs = (rel) => join(repoRoot, rel);

  // pack.json first: it names the learner's language and the code folder the other paths depend on.
  const packRel = `${g}/pack.json`;
  let packJson = null;
  if (existsSync(abs(packRel))) { try { packJson = JSON.parse(readFileSync(abs(packRel), 'utf8')); } catch { /* reported below */ } }
  const native = nativeArg ?? (typeof packJson?.native === 'string' ? packJson.native : 'en');
  const code = typeof packJson?.code === 'string' ? packJson.code : undefined;
  const contract = packFiles({ lang, native, code });
  const byKey = new Map(contract.map((f) => [f.key, f]));
  const P = (key) => byKey.get(key).path;

  // ---- presence and JSON
  const data = new Map(); // key -> parsed JSON (or text for .md and .mjs)
  for (const f of contract) {
    const file = abs(f.path);
    if (!existsSync(file)) { if (f.required) bad(f.path, 'missing'); continue; }
    if (f.path.endsWith('.json')) {
      try { data.set(f.key, JSON.parse(readFileSync(file, 'utf8'))); } catch (e) { bad(f.path, `not valid JSON: ${e.message}`); }
    } else data.set(f.key, readFileSync(file, 'utf8'));
  }
  const has = (key) => data.has(key);
  const get = (key) => data.get(key);
  const list = (key, { empty = false } = {}) => {
    if (!has(key)) return null;
    const v = get(key);
    if (!Array.isArray(v)) { bad(P(key), 'must hold a list'); return null; }
    if (!v.length && !empty) bad(P(key), 'is empty');
    return v;
  };
  const idOf = (kind) => new RegExp(`^${lang}:${kind}:.+`);

  // ---- shapes, file by file
  const wordList = list('word-list');
  wordList?.forEach((w, i) => { if (!isObj(w) || !text(w.lemma) || !text(w.pos) || !text(w.gloss)) bad(P('word-list'), `entry ${i} needs lemma, pos and gloss`); });
  const headwords = list('headwords');
  headwords?.forEach((h, i) => {
    const at = `entry ${i}${text(h?.id) ? ` (${h.id})` : ''}`;
    if (!idOf('lex').test(h?.id ?? '')) bad(P('headwords'), `${at}: id must be ${lang}:lex:<key>`);
    if (!text(h?.lemma) || !text(h?.pos)) bad(P('headwords'), `${at}: needs lemma and pos`);
    if (!LEVELS.includes(h?.cefr)) bad(P('headwords'), `${at}: cefr must be one of ${LEVELS.join(', ')}`);
    if (!validCefrSource(h?.cefrSource)) bad(P('headwords'), `${at}: cefrSource must say how the level was decided ("agent: ..." or "team: ...")`);
    if (!Array.isArray(h?.paradigms)) bad(P('headwords'), `${at}: paradigms must be a list`);
    if (!Array.isArray(h?.senses)) bad(P('headwords'), `${at}: senses must be a list`);
  });
  const forms = list('forms', { empty: true });
  forms?.forEach((x, i) => { if (!idOf('form').test(x?.id ?? '') || !text(x?.of) || !text(x?.cell) || !text(x?.surface)) bad(P('forms'), `entry ${i}${text(x?.id) ? ` (${x.id})` : ''}: needs an id ${lang}:form:<key>, of, cell and surface`); });
  const paradigms = list('paradigms', { empty: true });
  paradigms?.forEach((x, i) => {
    const at = `entry ${i}${text(x?.id) ? ` (${x.id})` : ''}`;
    if (!idOf('cx').test(x?.id ?? '') || !text(x?.label)) bad(P('paradigms'), `${at}: needs an id ${lang}:cx:<key> and a label`);
    if (!LEVELS.includes(x?.cefr) || !validCefrSource(x?.cefrSource)) bad(P('paradigms'), `${at}: needs a cefr level and a cefrSource`);
    if (!Array.isArray(x?.needs)) bad(P('paradigms'), `${at}: needs must be a list`);
    if (!Array.isArray(x?.rules) || x.rules.some((r) => !text(r?.cell) || typeof r.strip !== 'string' || typeof r.add !== 'string')) bad(P('paradigms'), `${at}: rules must be a list of { cell, strip, add }`);
  });
  const constructions = list('constructions');
  constructions?.forEach((x, i) => {
    const at = `entry ${i}${text(x?.id) ? ` (${x.id})` : ''}`;
    if (!idOf('cx').test(x?.id ?? '') || !text(x?.label)) bad(P('constructions'), `${at}: needs an id ${lang}:cx:<key> and a label`);
    if (!LEVELS.includes(x?.cefr) || !validCefrSource(x?.cefrSource)) bad(P('constructions'), `${at}: needs a cefr level and a cefrSource`);
    if (!Array.isArray(x?.needs)) bad(P('constructions'), `${at}: needs must be a list`);
    if (x?.detect && !Array.isArray(x?.examples?.match)) bad(P('constructions'), `${at}: a construction with a detector needs examples.match`);
  });
  const roles = has('method-roles') ? get('method-roles') : null;
  if (roles !== null) {
    if (!isObj(roles)) bad(P('method-roles'), 'must hold an object');
    else {
      if (!isObj(roles.wordClass) || !Object.keys(roles.wordClass).length) bad(P('method-roles'), 'wordClass must map at least one part of speech to a class');
      if (!Array.isArray(roles.slotDefault)) bad(P('method-roles'), 'slotDefault must be a list of classes');
      for (const k of ['kernelNeededBy', 'kernelVerbNeeds']) if (typeof roles[k] !== 'number') bad(P('method-roles'), `${k} must be a number`);
    }
  }
  const settings = has('settings') ? get('settings') : null;
  if (settings !== null) {
    if (!isObj(settings)) bad(P('settings'), 'must hold an object');
    else {
      if (!Array.isArray(settings.rowPrefixes)) bad(P('settings'), 'rowPrefixes must be a list (it may be empty)');
      const sf = settings.sentenceForms;
      if (!isObj(sf) || !Array.isArray(sf.cells) || !Array.isArray(sf.paradigms)) bad(P('settings'), 'sentenceForms must be { cells: [...], paradigms: [...] }');
      else if (!sf.cells.length && !sf.paradigms.length) bad(P('settings'), 'sentenceForms names no cell and no paradigm, so no verb could ever head a sentence');
      if (!isObj(settings.formPatterns)) bad(P('settings'), 'formPatterns must be an object { cell prefix: pattern id }');
      const rf = settings.regularForms;
      if (!isObj(rf) || !Array.isArray(rf.cells) || !Array.isArray(rf.suffixes)) bad(P('settings'), 'regularForms must be { cells: [...], suffixes: [...] }');
      if (settings.acceptance !== undefined && !['course', 'book'].includes(settings.acceptance?.reference)) bad(P('settings'), 'acceptance.reference must be "course" or "book"');
    }
  }
  const names = list('names');
  names?.forEach((x, i) => { if (!idOf('name').test(x?.id ?? '') || !text(x?.surface)) bad(P('names'), `entry ${i}${text(x?.id) ? ` (${x.id})` : ''}: needs an id ${lang}:name:<key> and a surface`); });
  if (has('course-map') && !isObj(get('course-map'))) bad(P('course-map'), 'must hold an object');
  const script = has('script') ? list('script') : null;
  script?.forEach((x, i) => { if (!idOf('scr').test(x?.id ?? '') || !text(x?.glyph) || !text(x?.reading)) bad(P('script'), `entry ${i}: needs an id ${lang}:scr:<key>, a glyph and a reading`); });
  const warm = list('warm-up');
  warm?.forEach((x, i) => {
    const at = `entry ${i}${text(x?.lemma) ? ` (${x.lemma})` : ''}`;
    if (!text(x?.lemma) || !text(x?.gloss)) bad(P('warm-up'), `${at}: needs a lemma and a gloss`);
    if (!text(x?.evidence?.source) || !text(x?.evidence?.url)) bad(P('warm-up'), `${at}: needs evidence { source, url }`);
    else if (/^repo:/.test(x.evidence.url)) {
      if (!existsSync(abs(x.evidence.url.slice(5)))) bad(P('warm-up'), `${at}: evidence names ${x.evidence.url}, which is missing`);
    } else if (!/^https?:\/\//.test(x.evidence.url)) bad(P('warm-up'), `${at}: evidence url must be an http URL, or repo:<path> for a file in this repository`);
  });
  const repoCited = (warm ?? []).filter((x) => /^repo:/.test(x?.evidence?.url ?? '')).length;
  if (repoCited) notes.push(`${P('warm-up')}: ${repoCited} of ${warm.length} warm-up words cite a repository file, not an outside source`);
  for (const key of ['book', 'app']) {
    if (!has(key)) continue;
    const b = get(key); const file = P(key);
    if (!isObj(b)) { bad(file, 'must hold an object'); continue; }
    if (b.schema !== 'la-baseline@1') bad(file, 'schema must be la-baseline@1');
    const s = b.source;
    if (!isObj(s) || !text(s.title) || !text(s.publisher) || !Number.isInteger(s.year)) bad(file, 'source needs a title, a publisher and a year');
    if (!/^https?:\/\//.test(s?.url ?? '')) bad(file, 'source needs an http url');
    if (!isDate(s?.retrieved)) bad(file, 'source needs retrieved, the date the source was read (YYYY-MM-DD)');
    if (!isObj(b.levels) || !Object.keys(b.levels).length) bad(file, 'levels must give each level its number of units');
    if (!Array.isArray(b.moves) || !b.moves.length) bad(file, 'moves is empty: name at least one grammar item where the source places it');
    (b.moves ?? []).forEach((m, i) => {
      const units = b.levels?.[m?.level]?.units;
      if (!Number.isInteger(units) || units < 1) bad(file, `move ${i} (${m?.pattern}): level ${m?.level} has no unit count`);
      else if (!(Number.isInteger(m.unit) && m.unit >= 0 && m.unit <= units)) bad(file, `move ${i} (${m?.pattern}): unit ${m?.unit} is outside 0 to ${units}`);
      // A move with quote null and an `at` that says where the source places the item, and why its words are not
      // quoted, is reported as a note: a reviewer sees it on every check. Any other move without a quote is refused.
      if (m?.quote === null && text(m?.at)) notes.push(`${file}: move ${i} (${m.pattern}) has no quote; at: ${m.at}`);
      else if (!text(m?.quote)) bad(file, `move ${i} (${m?.pattern}): needs a quote, the source's own words for the item`);
    });
    // Optional word moves, from the source's own word lists: each names a headword, a unit of its level, the
    // source's row as printed (quote) and where the source lists it (at).
    if (b.words !== undefined && !Array.isArray(b.words)) bad(file, 'words must be a list of { id, level, unit, quote, at }');
    (Array.isArray(b.words) ? b.words : []).forEach((m, i) => {
      const units = b.levels?.[m?.level]?.units;
      if (!Number.isInteger(units) || units < 1) bad(file, `word ${i} (${m?.id}): level ${m?.level} has no unit count`);
      else if (!(Number.isInteger(m.unit) && m.unit >= 1 && m.unit <= units)) bad(file, `word ${i} (${m?.id}): unit ${m?.unit} is outside 1 to ${units}`);
      if (!text(m?.quote)) bad(file, `word ${i} (${m?.id}): needs a quote, the source's row as printed`);
      if (!text(m?.at)) bad(file, `word ${i} (${m?.id}): needs at, where the source lists the word`);
    });
  }
  for (const key of ['exponents', 'reading-limits']) if (has(key)) list(key, { empty: true });
  for (const key of ['level-A1', 'level-A2', 'level-B1']) {
    if (!has(key)) continue;
    const l = get(key); const file = P(key); const level = key.slice(6);
    if (!isObj(l)) { bad(file, 'must hold an object'); continue; }
    if (l.lang !== lang || l.level !== level) bad(file, `lang must be ${lang} and level ${level}`);
    const sp = coreListStatusProblem(l); if (sp) bad(file, `the list ${sp}`);
    if (!Array.isArray(l.words) || !Array.isArray(l.constructions)) bad(file, 'words and constructions must be lists');
    else if (!l.words.length && !l.constructions.length) bad(file, 'is empty: list the words and constructions of the level');
  }
  if (has('cognates')) for (const m of checkPairShape(get('cognates'))) bad(P('cognates'), m);
  const course = has('course') ? get('course') : null;
  if (course !== null) {
    if (!isObj(course) || course.schema !== 'la-course@1') bad(P('course'), 'schema must be la-course@1');
    else {
      if (course.language !== lang) bad(P('course'), `language must be ${lang}`);
      if (course.native !== native) bad(P('course'), `native must be ${native}, as pack.json says`);
      if (!Array.isArray(course.units)) bad(P('course'), 'units must be a list (empty until lessons are written)');
    }
  }
  for (const k of ['lesson', 'guide', 'reading', 'practice', 'unit_exam']) {
    if (has(`recipe-${k}`)) for (const p of validateRecipe(get(`recipe-${k}`), P(`recipe-${k}`), k)) bad(P(`recipe-${k}`), p.message ?? JSON.stringify(p));
  }
  if (has('recipe-time')) for (const p of validateTime(get('recipe-time'), P('recipe-time'))) bad(P('recipe-time'), p.message ?? JSON.stringify(p));
  if (has('writing-notes')) {
    const t = get('writing-notes');
    if (!t.trim()) bad(P('writing-notes'), 'is empty');
    else if (t.includes(FILL)) bad(P('writing-notes'), `still has ${t.split('\n').filter((l) => l.includes(FILL)).length} ${FILL} lines to replace`);
  }
  if (has('frequency')) {
    const pin = get('frequency'); const file = P('frequency');
    if (!isObj(pin) || pin.schema !== 'la-frequency-pin@1') bad(file, 'schema must be la-frequency-pin@1');
    if (!text(pin?.file)) bad(file, 'file must name the frequency file (for example <lang>.tsv)');
    if (!/^[0-9a-f]{64}$/.test(pin?.sha256 ?? '')) bad(file, 'sha256 must be the 64-character checksum of the frequency file');
    if (!text(pin?.source)) bad(file, 'source must name the list the file was made from, its URL and its licence');
    if (text(pin?.file) && /^[0-9a-f]{64}$/.test(pin?.sha256 ?? '')) {
      const local = join(frequencyDir, pin.file);
      if (!existsSync(local)) notes.push(`${file}: the frequency file ${pin.file} is not on this machine (${frequencyDir}); the acceptance run will stop until it is`);
      else if (sha(local) !== pin.sha256) bad(file, `the frequency file on this machine (${local}) has sha256 ${sha(local)}, not the pinned ${pin.sha256}`);
    }
  }

  // ---- the pack's code: it loads, and imports only what it may
  const cd = codeDir(lang, code);
  const codeAbs = abs(cd);
  if (code !== undefined && !inside(repoRoot, codeAbs)) bad(packRel, `code ${code} is outside the repository`);
  const declared = new Set((Array.isArray(packJson?.outsideImports) ? packJson.outsideImports : []).map((x) => `${x?.from}|${x?.imports}`));
  const shown = new Set();
  const walk = (file, seen = new Set()) => {
    if (seen.has(file)) return; seen.add(file);
    const src = readFileSync(file, 'utf8');
    const specs = [...src.matchAll(/(?:^|\n)\s*(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|(?:^|\n)\s*import\s*['"]([^'"]+)['"]|\bimport\(\s*['"]([^'"]+)['"]\s*\)|\brequire\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1] ?? m[2] ?? m[3] ?? m[4]);
    const from = toPosix(relative(repoRoot, file));
    for (const spec of specs) {
      if (spec.startsWith('node:')) continue;
      const target = /^\.{1,2}\//.test(spec) ? resolvePath(dirname(file), spec) : null;
      const targetRel = target ? toPosix(relative(repoRoot, target)) : spec;
      if (target && inside(codeAbs, target)) {
        if (!existsSync(target)) bad(from, `imports ${spec}, which is missing`);
        else walk(target, seen);
        continue;
      }
      const otherLanguage = target && inside(SHARED_GRAPH, target) && /^[a-z]{2,3}$/.test(toPosix(relative(SHARED_GRAPH, target)).split('/')[0]);
      if (target && inside(SHARED_GRAPH, target) && !otherLanguage) continue;
      if (declared.has(`${from}|${targetRel}`)) { if (!shown.has(`${from}|${targetRel}`)) notes.push(`${from} imports ${targetRel}, outside scripts/graph, as pack.json declares`); shown.add(`${from}|${targetRel}`); continue; }
      bad(from, `imports ${spec} (${targetRel}), ${otherLanguage ? "another language's code" : 'outside scripts/graph and the pack\'s own folder'}; a pack's code may import only node: built-ins, scripts/graph/ and its own folder, or list the import in pack.json outsideImports with a reason`);
    }
  };
  for (const key of ['language', 'inflect']) {
    const t = has(key) ? get(key) : '';
    const left = t.split('\n').filter((l) => l.includes(FILL)).length;
    if (left) bad(P(key), `still has ${left} ${FILL} line${left === 1 ? '' : 's'} to replace with this language's own code`);
  }
  let L = null;
  if (existsSync(abs(P('language')))) {
    walk(abs(P('language')));
    try { L = language(lang, abs(P('language'))); } catch (e) { bad(P('language'), `does not load as the language module: ${e.message}`); }
  }
  if (existsSync(abs(P('inflect')))) {
    walk(abs(P('inflect')));
    try { const m = await import(pathToFileURL(abs(P('inflect'))).href); if (typeof m.inflect !== 'function') bad(P('inflect'), 'must export a function inflect(entry, rulesOf)'); } catch (e) { bad(P('inflect'), `does not load: ${e.message}`); }
  }

  // ---- cross-references through the loaded graph
  let graph = null;
  const graphFiles = ['headwords', 'forms', 'paradigms', 'constructions', 'names', 'course-map', 'settings'];
  for (const shared of ['curriculum-graph/core/settings.json', 'curriculum-graph/core/functions.json']) if (!existsSync(abs(shared))) bad(shared, 'missing: the repository is not a whole checkout');
  if (L && graphFiles.every(has)) {
    try { graph = loadGraph(join(repoRoot, 'curriculum-graph'), lang, { languageModule: abs(P('language')), native }); } catch (e) { bad(/settings/.test(e.message) ? P('settings') : g, `the graph does not load: ${e.message}`); }
  }
  if (graph) {
    const cxIds = new Set([...(graph.paradigms ?? []), ...(graph.constructions ?? [])].map((c) => c.id));
    const paradigmIds = new Set((graph.paradigms ?? []).map((c) => c.id));
    const hwIds = new Set(graph.headwords.map((h) => h.id));
    const levelFileOf = (id) => ['level-A1', 'level-A2', 'level-B1'].find((k) => has(k) && [...(get(k).words ?? []), ...(get(k).constructions ?? [])].includes(id));
    const fileOfIssue = (i) => {
      const n = String(i.nodeId ?? '');
      if (i.rule === 'core-level-mismatch') return P(levelFileOf(n) ?? 'level-A1');
      if (n.startsWith('core:')) return P(`level-${n.split('-').at(-1)}`);
      if (n.startsWith('pair:')) return P('cognates');
      if (n.startsWith('exponents[')) return P('exponents');
      if (n.startsWith('readingLimits')) return P('reading-limits');
      if (n.startsWith('courseMap:')) return P('course-map');
      if (n.startsWith(`${lang}:form:`)) return P('forms');
      if (n.startsWith(`${lang}:lex:`)) return P('headwords');
      if (n.startsWith(`${lang}:name:`)) return P('names');
      if (n.startsWith(`${lang}:cx:`)) return P(paradigmIds.has(n) ? 'paradigms' : 'constructions');
      return g;
    };
    for (const i of validateGraph(graph)) if (i.severity !== 'warning' && i.severity !== 'info') bad(fileOfIssue(i), i.message);
    const index = L.buildFormIndex(graph);
    const isWord = L.targetWordTest(graph, index);
    const read = (s) => { const toks = L.tokenize(s, { isWord }); return { toks, readings: toks.map((t) => L.lookupToken(index, t)) }; };
    for (const c of graph.constructions.filter((x) => x.detect && Array.isArray(x.examples?.match))) {
      for (const s of c.examples.match) { const { toks, readings } = read(s); if (!matchPattern(toks, readings, c.detect, graph.names)) bad(P('constructions'), `${c.id}: its detector should match its example "${s}" and does not`); }
      for (const s of c.examples.noMatch ?? []) { const { toks, readings } = read(s); if (matchPattern(toks, readings, c.detect, graph.names)) bad(P('constructions'), `${c.id}: its detector matches "${s}", an example it should not match`); }
    }
    // word list: every entry is built
    const lemmaPos = new Set(graph.headwords.map((h) => `${h.lemma}|${h.pos}`));
    for (const w of wordList ?? []) if (text(w?.lemma) && !lemmaPos.has(`${w.lemma}|${w.pos}`)) bad(P('word-list'), `${w.lemma} (${w.pos}) has no headword yet: run graph:add-words ${lang}`);
    // roles
    if (isObj(roles)) {
      const short = (id) => id.replace(/^[a-z]{2,3}:(cx|lex|form):/, '');
      const cxShort = new Set([...cxIds].map(short));
      for (const field of ['slotExact', 'roleExact', 'frameVerbs']) for (const k of Object.keys(roles[field] ?? {})) if (!cxShort.has(k)) bad(P('method-roles'), `${field} names ${k}, which is no pattern of the graph`);
      for (const [k, vs] of Object.entries(roles.frameVerbs ?? {})) for (const v of vs) if (!hwIds.has(v)) bad(P('method-roles'), `frameVerbs ${k} names ${v}, which is no headword`);
      for (const [k, vs] of Object.entries(roles.markers ?? {})) {
        if (!hwIds.has(k)) bad(P('method-roles'), `markers names ${k}, which is no headword`);
        for (const v of vs) if (!cxIds.has(v)) bad(P('method-roles'), `markers ${k} names ${v}, which is no pattern`);
      }
      const verbClass = new Set(Object.entries(roles.wordClass ?? {}).filter(([, c]) => c === 'V').map(([pos]) => pos));
      for (const id of roles.selfPredicating ?? []) {
        const c = graph.constructions.find((x) => x.id === id);
        if (!c) { bad(P('method-roles'), `selfPredicating names ${id}, which is no construction`); continue; }
        for (const s of c.examples?.match ?? []) {
          const { toks, readings } = read(s);
          const verbs = toks.filter((t, i) => readings[i].some((r) => verbClass.has(r.pos))).map((t) => t.surface);
          if (verbs.length) bad(P('constructions'), `${id} is selfPredicating, so its match example "${s}" must hold no verb, and it holds ${verbs.join(', ')}`);
        }
      }
    }
    // settings
    if (isObj(settings)) {
      for (const p of settings.sentenceForms?.paradigms ?? []) if (!cxIds.has(p)) bad(P('settings'), `sentenceForms names ${p}, which is no paradigm or pattern of the graph`);
      for (const [cell, p] of Object.entries(settings.formPatterns ?? {})) if (!cxIds.has(p)) bad(P('settings'), `formPatterns ${cell} names ${p}, which is no pattern of the graph`);
      for (const p of settings.whyPatterns ?? []) if (!cxIds.has(p)) bad(P('settings'), `whyPatterns names ${p}, which is no pattern of the graph`);
      const el = settings.regularForms?.elision?.pattern;
      if (el && !cxIds.has(el)) bad(P('settings'), `regularForms.elision names ${el}, which is no pattern of the graph`);
    }
    for (const key of ['book', 'app']) if (has(key)) for (const m of get(key).moves ?? []) if (!cxIds.has(m?.pattern)) bad(P(key), `a move names ${m?.pattern}, which is no pattern of the graph`);
    for (const key of ['book', 'app']) if (has(key) && Array.isArray(get(key).words)) for (const m of get(key).words) if (!hwIds.has(m?.id)) bad(P(key), `a word move names ${m?.id}, which is no headword of the graph`);
    // fallbacks
    if (has('fallbacks')) for (const part of ['kept', 'unreadable']) for (const [s, e] of Object.entries(get('fallbacks')[part] ?? {})) for (const id of e?.ids ?? []) if (!hwIds.has(id)) bad(P('fallbacks'), `${part} ${s} names ${id}, which is no headword`);
    // script: every character of every spelling is listed
    if (script) {
      const glyphs = new Set(script.map((x) => x.glyph));
      const missing = new Set();
      for (const s of [...graph.headwords.map((h) => h.lemma), ...graph.forms.map((f) => f.surface)]) for (const ch of String(s).normalize('NFC')) if (/\p{L}/u.test(ch) && !glyphs.has(ch) && !glyphs.has(ch.toLowerCase())) missing.add(ch);
      if (missing.size) bad(P('script'), `lists no entry for ${missing.size} characters the graph's spellings use: ${[...missing].slice(0, 20).join(' ')}`);
    }
    // warm-up words, and the first lesson of every order file
    const R = makeResolver({ graph, pack: { rowPrefixes: Array.isArray(settings?.rowPrefixes) ? settings.rowPrefixes : [], fallbacks: has('fallbacks') ? get('fallbacks') : {} } });
    const warmIds = new Set();
    for (const w of warm ?? []) {
      if (!text(w?.lemma)) continue;
      const r = R.read(w.lemma);
      if (!r || r.unread.length) bad(P('warm-up'), `the graph cannot read the warm-up word ${w.lemma}${r?.unread.length ? ` (${r.unread.join(', ')})` : ''}`);
      else for (const id of r.ids) warmIds.add(id);
    }
    const orders = join(repoRoot, 'content', lang, 'orders');
    if (warm && existsSync(orders)) {
      for (const f of readdirSync(orders).filter((x) => x.endsWith('.json')).sort()) {
        let o; try { o = JSON.parse(readFileSync(join(orders, f), 'utf8')); } catch { continue; }
        const first = Array.isArray(o?.lessons) ? o.lessons.find((l) => l.unit === 1 && l.lesson === 1) : null;
        if (!first) continue;
        const outside = spellings(first.spellings).filter((s) => { const r = R.read(s); return !r || r.ids.some((id) => !warmIds.has(id)); });
        if (outside.length) bad(`content/${lang}/orders/${f}`, `the first lesson lists ${outside.join(', ')}, which ${outside.length > 1 ? 'are' : 'is'} not in warm-up.json`);
      }
    }
  }

  // ---- pack.json
  if (packJson !== null) {
    const p = packJson;
    if (!isObj(p) || p.schema !== 'la-pack@1') bad(packRel, 'schema must be la-pack@1');
    if (p?.lang !== lang) bad(packRel, `lang must be ${lang}`);
    if (!/^[a-z]{2,3}$/.test(p?.native ?? '')) bad(packRel, 'native must be the learner\'s language code');
    if (p?.outsideImports !== undefined && (!Array.isArray(p.outsideImports) || p.outsideImports.some((x) => !text(x?.from) || !text(x?.imports) || !text(x?.why)))) bad(packRel, 'outsideImports must be a list of { from, imports, why }');
    const entries = isObj(p?.files) ? p.files : null;
    if (!entries) bad(packRel, 'files must give each file of the pack its { status, by, date, source }');
    else {
      for (const f of contract) if (f.key !== 'pack' && existsSync(abs(f.path)) && !entries[f.path]) bad(packRel, `files has no entry for ${f.path}`);
      for (const [path, e] of Object.entries(entries)) {
        if (!existsSync(abs(path))) { bad(packRel, `files names ${path}, which is missing`); continue; }
        if (!STATUSES.includes(e?.status)) { bad(packRel, `${path}: status must be one of ${STATUSES.join(', ')}, not ${JSON.stringify(e?.status)}`); continue; }
        if (!text(e?.by) || !isDate(e?.date)) bad(packRel, `${path}: needs by (who wrote or checked it) and date (YYYY-MM-DD)`);
        if (e.status === 'reviewed') {
          if (!text(e.review) || !existsSync(abs(e.review))) bad(packRel, `${path}: reviewed, but its review record ${e.review ?? '(none named)'} is missing`);
          if (!statSync(abs(path)).isFile() || e.sha256 !== sha(abs(path))) bad(packRel, `${path} changed since its review (sha256 ${e.sha256 ?? 'none'}); set its status back to checked until it is reviewed again`);
        }
      }
      const counts = Object.fromEntries(STATUSES.map((s) => [s, Object.values(entries).filter((e) => e?.status === s).length]));
      notes.push(`${packRel}: ${STATUSES.map((s) => `${counts[s]} ${s}`).join(', ')}`);
    }
  }

  const rank = new Map(contract.map((f, i) => [f.path, i]));
  problems.sort((a, b) => (rank.get(a.file) ?? 999) - (rank.get(b.file) ?? 999));
  return { problems, notes };
}

export async function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? TOOLS_ROOT);
  const native = take('--native') ?? undefined;
  const [lang] = argv;
  if (!lang) { process.stderr.write('usage: node scripts/plan/accept/pack-check.mjs <lang> [--native <code>] [--repo <root>]\n'); return 2; }
  let result;
  try { result = await checkPack({ repoRoot, lang, native }); } catch (e) {
    if (e instanceof PackError) { process.stderr.write(`${e.message}\n`); return 2; }
    throw e;
  }
  const out = [...result.problems.map((p) => `${p.file}: ${p.message}`), ...result.notes.map((n) => `note: ${n}`)];
  out.push(result.problems.length ? `${result.problems.length} problem${result.problems.length === 1 ? '' : 's'}` : 'ok');
  process.stdout.write(`${out.join('\n')}\n`);
  return result.problems.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
